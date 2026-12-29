import { readFile } from "node:fs/promises";
import yaml from "js-yaml";
import path from "node:path";
import { DevkitError } from "../utils/errors";
import { assertNoSymlinkAncestors, resolveInside } from "../utils/path-safety";

export const TOOLKIT_CONFIG_PATH = ".devkit/config/toolkit.yaml";

export async function readToolkitVersion(sourceRoot: string): Promise<string> {
  await assertNoSymlinkAncestors(sourceRoot, TOOLKIT_CONFIG_PATH);
  const configPath = resolveInside(sourceRoot, TOOLKIT_CONFIG_PATH);
  let parsed: unknown;
  try {
    parsed = yaml.load(await readFile(configPath, "utf8"));
  } catch {
    throw new DevkitError("SOURCE_CONFIG_INVALID", "Toolkit source configuration is missing or invalid YAML.");
  }
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !("toolkit" in parsed) ||
    typeof parsed.toolkit !== "object" ||
    parsed.toolkit === null ||
    !("id" in parsed.toolkit) ||
    parsed.toolkit.id !== "dev-toolkit-v10" ||
    !("version" in parsed.toolkit) ||
    typeof parsed.toolkit.version !== "string" ||
    !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(parsed.toolkit.version)
  ) {
    throw new DevkitError("SOURCE_CONFIG_INVALID", "Toolkit source configuration has no valid Dev Toolkit V10 version.");
  }
  return parsed.toolkit.version;
}

export function compareVersions(left: string, right: string): number {
  const parse = (version: string): { numbers: number[]; suffix: string } => {
    const [main, suffix = ""] = version.split("-", 2);
    return { numbers: main.split(".").map((part) => Number(part)), suffix };
  };
  const a = parse(left);
  const b = parse(right);
  for (let index = 0; index < 3; index += 1) {
    const difference = (a.numbers[index] ?? 0) - (b.numbers[index] ?? 0);
    if (difference !== 0) {
      return Math.sign(difference);
    }
  }
  if (a.suffix === b.suffix) {
    return 0;
  }
  if (!a.suffix) {
    return 1;
  }
  if (!b.suffix) {
    return -1;
  }
  return a.suffix.localeCompare(b.suffix);
}

export function resolveDefaultSource(): string {
  return path.resolve(__dirname, "..", "assets");
}
