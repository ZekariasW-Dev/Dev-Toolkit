import { DevkitError } from "../utils/errors";
import type { CommandOptions } from "../engine/installer";

export type CommandName = "install" | "update" | "doctor" | "uninstall";

export interface CliArguments {
  command: CommandName;
  options: CommandOptions;
  yes: boolean;
  json: boolean;
  help: boolean;
}

const VALUE_OPTIONS = new Set(["--target", "--source", "--adapter"]);
const BOOLEAN_OPTIONS = new Set(["--dry-run", "--yes", "--json", "--help", "-h"]);

export function parseArguments(args: string[]): CliArguments {
  const commandName = args[0];
  if (commandName === "--help" || commandName === "-h" || commandName === undefined) {
    return {
      command: "doctor",
      options: {},
      yes: false,
      json: false,
      help: true
    };
  }
  if (!["install", "update", "doctor", "uninstall"].includes(commandName)) {
    throw new DevkitError("INVALID_COMMAND", `Unknown command '${commandName}'. Use install, update, doctor, or uninstall.`);
  }
  const options: CommandOptions = {};
  let yes = false;
  let json = false;
  let help = false;
  const seen = new Set<string>();

  for (let index = 1; index < args.length; index += 1) {
    const token = args[index];
    if (!VALUE_OPTIONS.has(token) && !BOOLEAN_OPTIONS.has(token)) {
      throw new DevkitError("INVALID_ARGUMENT", `Unknown option '${token}'.`);
    }
    if (seen.has(token)) {
      throw new DevkitError("INVALID_ARGUMENT", `Option '${token}' was supplied more than once.`);
    }
    seen.add(token);
    if (VALUE_OPTIONS.has(token)) {
      const value = args[index + 1];
      if (!value || value.startsWith("--")) {
        throw new DevkitError("INVALID_ARGUMENT", `Option '${token}' requires a value.`);
      }
      index += 1;
      if (token === "--target") options.target = value;
      if (token === "--source") options.source = value;
      if (token === "--adapter") options.adapter = value;
      continue;
    }
    if (token === "--dry-run") options.dryRun = true;
    if (token === "--yes") yes = true;
    if (token === "--json") json = true;
    if (token === "--help" || token === "-h") help = true;
  }

  if (commandName === "doctor" && (options.dryRun || yes)) {
    throw new DevkitError("INVALID_ARGUMENT", "doctor does not accept --dry-run or --yes.");
  }
  if (commandName === "uninstall" && (options.source !== undefined)) {
    throw new DevkitError("INVALID_ARGUMENT", "uninstall does not accept --source.");
  }
  return {
    command: commandName as CommandName,
    options,
    yes,
    json,
    help
  };
}

export const HELP = `Dev Toolkit V10 installer

Usage:
  devkit <install|update|doctor|uninstall> [options]

Options:
  --target <directory>  Project directory (default: current directory)
  --source <directory>  Local V10 source tree (default: bundled toolkit assets)
  --adapter <name>      Adapter to install (github-copilot; default)
  --dry-run             Preview changes without writing
  --yes                 Confirm changes in non-interactive use
  --json                Write a machine-readable result
  --help                Show this help

Install and update read local toolkit files only. They do not execute project scripts or contact a service.
`;
