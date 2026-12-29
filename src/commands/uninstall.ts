import { uninstall, type CommandOptions, type LifecycleResult } from "../engine/installer";
import { confirmAction } from "../utils/confirm";
import { approveInterruptedRecovery, printResult } from "./shared";

export async function runUninstall(
  options: CommandOptions,
  yes: boolean,
  previewOnly: boolean
): Promise<LifecycleResult> {
  if (previewOnly || options.dryRun) {
    return uninstall({ ...options, dryRun: true });
  }
  let plan: LifecycleResult;
  try {
    plan = await uninstall({ ...options, dryRun: true });
  } catch (error) {
    const approved = await approveInterruptedRecovery(error, yes);
    if (!approved) throw new Error("Recovery declined; no files were changed.");
    return uninstall({ ...options, dryRun: false });
  }
  const removals = plan.operations.filter((item) => item.status === "planned").length;
  if (!yes) printResult(plan, false);
  const accepted = await confirmAction(
    `Remove ${removals} unchanged installer-owned files? Modified and unowned files will be preserved.`,
    yes,
    false
  );
  if (!accepted) {
    plan.issues.push("Uninstall cancelled; no files were changed.");
    return plan;
  }
  return uninstall({ ...options, dryRun: false });
}
