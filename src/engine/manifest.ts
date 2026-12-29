import { readFile, stat } from "node:fs/promises";
import { DevkitError } from "../utils/errors";
import { assertNoSymlinkAncestors, isMissing, normalizeRelativePath, resolveInside } from "../utils/path-safety";
import type { InstallationManifest, ManagedFileRecord } from "./types";

export const MANIFEST_PATH = ".devkit/installer-manifest.json";
export const JOURNAL_PATH = ".devkit/installer-transaction.json";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isVersion(value: unknown): value is string {
  return typeof value === "string" && /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(value);
}

export function validateManifest(value: unknown): InstallationManifest {
  if (!isRecord(value) || value.schema_version !== "1.0" || value.toolkit_id !== "dev-toolkit-v10") {
    throw new DevkitError("MANIFEST_INVALID", "Installation manifest has an unsupported or invalid schema.");
  }
  if (
    !isVersion(value.toolkit_version) ||
    !isVersion(value.installer_version) ||
    value.adapter !== "github-copilot" ||
    typeof value.installed_at !== "string" ||
    Number.isNaN(Date.parse(value.installed_at)) ||
    !isRecord(value.files)
  ) {
    throw new DevkitError("MANIFEST_INVALID", "Installation manifest is missing required valid fields.");
  }

  const files: Record<string, ManagedFileRecord> = {};
  const caseFolded = new Set<string>();
  for (const [inputPath, rawRecord] of Object.entries(value.files)) {
    const filePath = normalizeRelativePath(inputPath);
    if (filePath !== inputPath || filePath === MANIFEST_PATH || filePath === JOURNAL_PATH || !isRecord(rawRecord)) {
      throw new DevkitError("MANIFEST_INVALID", `Installation manifest contains an invalid managed entry: ${filePath}`);
    }
    const folded = filePath.toLocaleLowerCase("en-US");
    if (caseFolded.has(folded)) {
      throw new DevkitError("MANIFEST_INVALID", `Installation manifest has a case-colliding path: ${filePath}`);
    }
    caseFolded.add(folded);
    if (
      typeof rawRecord.owner !== "string" ||
      rawRecord.owner.length === 0 ||
      rawRecord.ownership !== "created" ||
      typeof rawRecord.source_sha256 !== "string" ||
      !/^[a-f0-9]{64}$/.test(rawRecord.source_sha256) ||
      typeof rawRecord.installed_sha256 !== "string" ||
      !/^[a-f0-9]{64}$/.test(rawRecord.installed_sha256)
    ) {
      throw new DevkitError("MANIFEST_INVALID", `Installation manifest has an invalid digest: ${filePath}`);
    }
    files[filePath] = {
      owner: rawRecord.owner,
      ownership: "created",
      source_sha256: rawRecord.source_sha256,
      installed_sha256: rawRecord.installed_sha256
    };
  }

  return {
    schema_version: "1.0",
    toolkit_id: "dev-toolkit-v10",
    toolkit_version: value.toolkit_version,
    installer_version: value.installer_version,
    adapter: "github-copilot",
    installed_at: value.installed_at,
    files
  };
}

export async function readManifest(root: string): Promise<InstallationManifest | undefined> {
  await assertNoSymlinkAncestors(root, MANIFEST_PATH);
  const absolute = resolveInside(root, MANIFEST_PATH);
  try {
    const info = await stat(absolute);
    if (info.size > 10 * 1024 * 1024) {
      throw new DevkitError("MANIFEST_INVALID", "Installation manifest exceeds the 10 MB safety limit.");
    }
    const text = await readFile(absolute, "utf8");
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      throw new DevkitError("MANIFEST_CORRUPT", "Installation manifest is not valid JSON; preserve it and inspect or restore it from backup.");
    }
    return validateManifest(parsed);
  } catch (error) {
    if (isMissing(error)) {
      return undefined;
    }
    throw error;
  }
}
