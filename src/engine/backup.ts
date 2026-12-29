import { randomUUID } from "node:crypto";
import { writeFile } from "node:fs/promises";
import { assertNoSymlinkAncestors, ensureSafeParentDirectories, normalizeRelativePath, resolveInside } from "../utils/path-safety";

export const BACKUP_ROOT = ".devkit/installer-backups";

export interface BackupRecord {
  original_path: string;
  backup_path: string;
  sha256: string;
}

export class BackupManager {
  private readonly transactionId: string;

  constructor(
    private readonly root: string,
    transactionId = `${new Date().toISOString().replace(/[:.]/g, "-")}-${randomUUID()}`
  ) {
    this.transactionId = transactionId;
  }

  get directory(): string {
    return `${BACKUP_ROOT}/${this.transactionId}`;
  }

  async save(relative: string, content: Buffer, digest: string): Promise<BackupRecord> {
    const safeRelative = normalizeRelativePath(relative);
    const backupPath = `${this.directory}/${safeRelative}`;
    await assertNoSymlinkAncestors(this.root, backupPath);
    const absolute = resolveInside(this.root, backupPath);
    await ensureSafeParentDirectories(this.root, backupPath);
    await assertNoSymlinkAncestors(this.root, backupPath);
    await writeFile(absolute, content, { flag: "wx" });
    return { original_path: safeRelative, backup_path: backupPath, sha256: digest };
  }
}
