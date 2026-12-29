import { install, type CommandOptions, type LifecycleResult } from "../engine/installer";
import { confirmAction } from "../utils/confirm";
import { approveInterruptedRecovery, printResult } from "./shared";

export async function runInstall(
  options: CommandOptions,
  yes: boolean,
  previewOnly: boolean
): Promise<LifecycleResult> {
  if (previewOnly || options.dryRun) {
    return install({ ...options, dryRun: true });
  }
  let plan: LifecycleResult;
  try {
    plan = await install({ ...options, dryRun: true });
  } catch (error) {
    const approved = await approveInterruptedRecovery(error, yes);
    if (!approved) throw new Error("Recovery declined; no files were changed.");
    return install({ ...options, dryRun: false });
  }
  if (plan.conflicts.length > 0) return plan;
  if (!yes) printResult(plan, false);
  const accepted = await confirmAction(
    `Install ${plan.operations.length - 1} toolkit files using adapter '${options.adapter ?? "github-copilot"}'?`,
    yes,
    false
  );
  if (!accepted) {
    plan.issues.push("Installation cancelled; no files were changed.");
    return plan;
  }
  return install({ ...options, dryRun: false });
}
