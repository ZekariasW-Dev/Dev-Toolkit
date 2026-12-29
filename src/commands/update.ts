import { update, type CommandOptions, type LifecycleResult } from "../engine/installer";
import { confirmAction } from "../utils/confirm";
import { approveInterruptedRecovery, printResult } from "./shared";

export async function runUpdate(
  options: CommandOptions,
  yes: boolean,
  previewOnly: boolean
): Promise<LifecycleResult> {
  if (previewOnly || options.dryRun) {
    return update({ ...options, dryRun: true });
  }
  let plan: LifecycleResult;
  try {
    plan = await update({ ...options, dryRun: true });
  } catch (error) {
    const approved = await approveInterruptedRecovery(error, yes);
    if (!approved) throw new Error("Recovery declined; no files were changed.");
    return update({ ...options, dryRun: false });
  }
  if (plan.operations.every((item) => item.status === "unchanged" || item.status === "preserved")) {
    return plan;
  }
  if (!yes) printResult(plan, false);
  const accepted = await confirmAction(
    `Update toolkit files from ${plan.currentVersion} to ${plan.toolkitVersion}; preserve all reported customizations?`,
    yes,
    false
  );
  if (!accepted) {
    plan.issues.push("Update cancelled; no files were changed.");
    return plan;
  }
  return update({ ...options, dryRun: false });
}
