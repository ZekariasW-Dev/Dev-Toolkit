import type { LifecycleResult } from "../engine/installer";
import { confirmAction } from "../utils/confirm";
import { DevkitError } from "../utils/errors";

export function printResult(result: LifecycleResult, json: boolean): void {
  if (json) {
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    return;
  }
  process.stdout.write(`${result.command} target: ${result.target}\n`);
  if (result.currentVersion) {
    process.stdout.write(`Installed version: ${result.currentVersion}\n`);
  }
  if (result.toolkitVersion) {
    process.stdout.write(`Source version: ${result.toolkitVersion}\n`);
  }
  if (result.operations.length > 0) {
    for (const operation of result.operations) {
      process.stdout.write(`- ${operation.status.padEnd(9)} ${operation.action}: ${operation.path}${operation.reason ? ` (${operation.reason})` : ""}\n`);
    }
  }

  for (const conflict of result.conflicts) {
    process.stdout.write(`CONFLICT ${conflict.path}: ${conflict.reason}\n`);
  }
  for (const issue of result.issues) {
    process.stdout.write(`ISSUE ${issue}\n`);
  }
  if (result.backupDirectory) {
    process.stdout.write(`Backups: ${result.backupDirectory}\n`);
  }
  if (result.stack.length > 0) {
  process.stdout.write("Detected stack:\n");

  for (const item of result.stack) {
    const versionDetails = item.version
      ? ` | Version: ${item.version} (${item.versionKind ?? "unknown"}; source: ${item.versionSource ?? "unknown"})`
      : "";

    process.stdout.write(
      `- ${item.name} [${item.category}]${versionDetails}\n`
    );
  }
} else {
  process.stdout.write(
    "Detected stack: no recognized markers (no technology assumed)\n"
  );
}
}

export async function approveInterruptedRecovery(error: unknown, yes: boolean): Promise<boolean> {
  if (!(error instanceof DevkitError) || error.code !== "RECOVERY_REQUIRED") {
    throw error;
  }
  process.stderr.write(`${error.message}\n`);
  return confirmAction(
    "Perform digest-checked rollback and continue with this command?",
    yes,
    false
  );
}
