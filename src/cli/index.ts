#!/usr/bin/env node
import { parseArguments, HELP } from "./args";
import { runDoctor } from "../commands/doctor";
import { runInstall } from "../commands/install";
import { runUninstall } from "../commands/uninstall";
import { runUpdate } from "../commands/update";
import { printResult } from "../commands/shared";
import { DevkitError } from "../utils/errors";

async function main(): Promise<void> {
  let parsed;
  try {
    parsed = parseArguments(process.argv.slice(2));
    if (parsed.help) {
      process.stdout.write(HELP);
      return;
    }
    if (
      parsed.json &&
      parsed.command !== "doctor" &&
      !parsed.yes &&
      !parsed.options.dryRun
    ) {
      throw new DevkitError("CONFIRMATION_REQUIRED", "JSON mode requires --yes for changes or --dry-run for a preview.");
    }

    const result = await (async () => {
      switch (parsed.command) {
        case "install":
          return runInstall(parsed.options, parsed.yes, Boolean(parsed.options.dryRun));
        case "update":
          return runUpdate(parsed.options, parsed.yes, Boolean(parsed.options.dryRun));
        case "doctor":
          return runDoctor(parsed.options);
        case "uninstall":
          return runUninstall(parsed.options, parsed.yes, Boolean(parsed.options.dryRun));
      }
    })();

    printResult(result, parsed.json);
    if (result.conflicts.length > 0 || result.issues.length > 0) {
      process.exitCode = 2;
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected installer failure.";
    if (parsed?.json) {
      process.stderr.write(`${JSON.stringify({ error: message, code: error instanceof DevkitError ? error.code : "UNEXPECTED" })}\n`);
    } else {
      process.stderr.write(`devkit: ${message}\n`);
      process.stderr.write("No further operation was attempted. Preserve existing files; inspect the manifest and backup directory before retrying.\n");
    }
    process.exitCode = 1;
  }
}

void main();
