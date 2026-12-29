import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { DevkitError } from "./errors";

export async function confirmAction(question: string, assumeYes: boolean, dryRun: boolean): Promise<boolean> {
  if (dryRun) return true;
  if (assumeYes) return true;
  if (!stdin.isTTY || !stdout.isTTY) {
    throw new DevkitError("CONFIRMATION_REQUIRED", "Non-interactive changes require --yes. Use --dry-run to preview without changes.");
  }
  const prompt = createInterface({ input: stdin, output: stdout });
  try {
    const answer = await prompt.question(`${question} [y/N] `);
    return answer.trim().toLowerCase() === "y" || answer.trim().toLowerCase() === "yes";
  } finally {
    prompt.close();
  }
}
