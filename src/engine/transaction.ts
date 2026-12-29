import { randomUUID } from "node:crypto";
import { readFile, rm, stat } from "node:fs/promises";
import { sha256 } from "../utils/hash";
import { assertNoSymlinkAncestors, isMissing, normalizeRelativePath, resolveInside } from "../utils/path-safety";
import { deleteManagedFile, fileDigest, readManagedFile, writeManagedFile } from "./files";
import { JOURNAL_PATH } from "./manifest";
import { BackupManager } from "./backup";
import type { FileChange } from "./types";
import { DevkitError } from "../utils/errors";

interface JournalOperation {
  path: string;
  action: "write" | "delete";
  previous_sha256?: string;
  backup_path?: string;
  next_sha256?: string;
}

interface TransactionJournal {
  schema_version: "1.0";
  transaction_id: string;
  operations: JournalOperation[];
}

function isJournal(value: unknown): value is TransactionJournal {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const record = value as Record<string, unknown>;
  const paths = new Set<string>();
  return record.schema_version === "1.0"
    && typeof record.transaction_id === "string"
    && /^[0-9a-f-]{36}$/i.test(record.transaction_id)
    && Array.isArray(record.operations)
    && record.operations.length <= 10000
    && record.operations.every((item) => {
      if (typeof item !== "object" || item === null || Array.isArray(item)) return false;
      const operation = item as Record<string, unknown>;
      const managedPath = operation.path;
      const backup = operation.backup_path;
      if (typeof managedPath !== "string" || managedPath === JOURNAL_PATH) return false;
      try {
        if (normalizeRelativePath(managedPath) !== managedPath) return false;
      } catch {
        return false;
      }
      if (managedPath.startsWith(".devkit/installer-backups/")) return false;
      const foldedPath = managedPath.toLocaleLowerCase("en-US");
      if (paths.has(foldedPath)) return false;
      paths.add(foldedPath);
      if (
        typeof backup === "string" &&
        backup !== `.devkit/installer-backups/${record.transaction_id}/${managedPath}`
      ) return false;
      if (operation.previous_sha256 !== undefined && typeof backup !== "string") return false;
      if (operation.action === "write" && operation.next_sha256 === undefined) return false;
      if (operation.action === "delete" && operation.next_sha256 !== undefined) return false;
      return typeof operation.path === "string"
        && (operation.action === "write" || operation.action === "delete")
        && (operation.previous_sha256 === undefined || (typeof operation.previous_sha256 === "string" && /^[a-f0-9]{64}$/.test(operation.previous_sha256)))
        && (operation.backup_path === undefined || typeof operation.backup_path === "string")
        && (operation.next_sha256 === undefined || (typeof operation.next_sha256 === "string" && /^[a-f0-9]{64}$/.test(operation.next_sha256)));
    });
}

export async function recoverInterruptedTransaction(root: string): Promise<string[]> {
  let raw: Buffer;
  try {
    await assertNoSymlinkAncestors(root, JOURNAL_PATH);
    const journalPath = resolveInside(root, JOURNAL_PATH);
    if ((await stat(journalPath)).size > 10 * 1024 * 1024) {
      throw new DevkitError("JOURNAL_CORRUPT", "Interrupted installer journal exceeds the 10 MB safety limit.");
    }
    raw = await readFile(journalPath);
  } catch (error) {
    if (isMissing(error)) return [];
    throw error;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    throw new DevkitError("JOURNAL_CORRUPT", `Interrupted installer journal is invalid. Preserve it and recover manually: ${JOURNAL_PATH}`);
  }
  if (!isJournal(parsed)) {
    throw new DevkitError("JOURNAL_CORRUPT", `Interrupted installer journal is invalid. Preserve it and recover manually: ${JOURNAL_PATH}`);
  }

  const conflicts: string[] = [];
  for (const operation of [...parsed.operations].reverse()) {
    const currentDigest = await fileDigest(root, operation.path);
    const currentIsExpectedNew = operation.action === "write" && currentDigest === operation.next_sha256;
    const currentIsAlreadyOld = currentDigest !== undefined && currentDigest === operation.previous_sha256;

    if (operation.previous_sha256 === undefined) {
      if (currentDigest === undefined) continue;
      if (currentIsExpectedNew) {
        await deleteManagedFile(root, operation.path);
      } else {
        conflicts.push(operation.path);
      }
      continue;
    }

    if (currentIsAlreadyOld) continue;
    if (operation.action === "delete" && currentDigest === undefined) {
      // The absence is the expected result of the interrupted deletion.
    } else if (currentIsExpectedNew) {
      // A partially applied write is safe to restore from its verified backup.
    } else if (currentDigest === undefined && operation.action === "write") {
      // A write may have been interrupted between removing/replacing the old file.
    } else {
      conflicts.push(operation.path);
      continue;
    }

    if (!operation.backup_path) {
      conflicts.push(operation.path);
      continue;
    }
    await assertNoSymlinkAncestors(root, operation.backup_path);
    const backupPath = resolveInside(root, operation.backup_path);
    const previousContent = await readFile(backupPath);
    if (sha256(previousContent) !== operation.previous_sha256) {
      conflicts.push(operation.path);
      continue;
    }
    await writeManagedFile(root, operation.path, previousContent);
  }

  if (conflicts.length > 0) {
    throw new DevkitError(
      "RECOVERY_CONFLICT",
      `Interrupted transaction could not safely restore modified paths: ${conflicts.join(", ")}. Backups are retained under ${parsed.transaction_id}.`
    );
  }
  await rm(resolveInside(root, JOURNAL_PATH), { force: true });
  return parsed.operations.map((operation) => operation.path);
}

export async function applyTransaction(root: string, changes: FileChange[]): Promise<{ backupDirectory?: string }> {
  for (const change of changes) {
    normalizeRelativePath(change.path);
    if (!change.delete && change.content === undefined) {
      throw new DevkitError("TRANSACTION_INVALID", `Write operation is missing content: ${change.path}`);
    }
    if (change.delete && change.content !== undefined) {
      throw new DevkitError("TRANSACTION_INVALID", `Delete operation must not contain content: ${change.path}`);
    }
  }
  const transactionId = randomUUID();
  const backups = new BackupManager(root, transactionId);
  const operations: JournalOperation[] = [];

  for (const change of changes) {
    const current = await readManagedFile(root, change.path);
    const previousDigest = current === undefined ? undefined : sha256(current);
    let backupPath: string | undefined;
    if (current !== undefined) {
      const backup = await backups.save(change.path, current, previousDigest!);
      backupPath = backup.backup_path;
    }
    operations.push({
      path: change.path,
      action: change.delete ? "delete" : "write",
      ...(previousDigest ? { previous_sha256: previousDigest } : {}),
      ...(backupPath ? { backup_path: backupPath } : {}),
      ...(!change.delete && change.content ? { next_sha256: sha256(change.content) } : {})
    });
  }

  const journal: TransactionJournal = {
    schema_version: "1.0",
    transaction_id: transactionId,
    operations
  };
  await writeManagedFile(root, JOURNAL_PATH, Buffer.from(`${JSON.stringify(journal, null, 2)}\n`, "utf8"));

  try {
    for (const change of changes) {
      if (change.delete) {
        await deleteManagedFile(root, change.path);
      } else if (change.content) {
        await writeManagedFile(root, change.path, change.content);
      } else {
        throw new DevkitError("TRANSACTION_INVALID", `Write operation is missing content: ${change.path}`);
      }
    }
    await rm(resolveInside(root, JOURNAL_PATH), { force: true });
  } catch (error) {
    try {
      await recoverInterruptedTransaction(root);
    } catch (recoveryError) {
      throw new DevkitError(
        "TRANSACTION_FAILED_RECOVERY_REQUIRED",
        `Installer transaction failed and automatic rollback was incomplete. ${error instanceof Error ? error.message : "Write failure"}. ${recoveryError instanceof Error ? recoveryError.message : "Recovery failure"}`
      );
    }
    throw error;
  }

  return operations.some((operation) => operation.backup_path)
    ? { backupDirectory: backups.directory }
    : {};
}
