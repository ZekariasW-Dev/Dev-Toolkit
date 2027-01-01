import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { load as loadYaml } from "js-yaml";
import { DevkitError } from "../utils/errors";
import { sha256 } from "../utils/hash";
import { assertNoSymlinkAncestors, canonicalRoot, isMissing, resolveInside } from "../utils/path-safety";
import { selectAdapter } from "./adapter";
import { detectManagedPathState } from "./conflicts";
import { fileDigest, readManagedFile } from "./files";
import { JOURNAL_PATH, MANIFEST_PATH, readManifest } from "./manifest";
import { collectSourceFiles } from "./files";
import { readToolkitVersion, compareVersions, resolveDefaultSource, TOOLKIT_CONFIG_PATH } from "./version";
import { applyTransaction, recoverInterruptedTransaction } from "./transaction";
import { detectStack, type StackDetection, type StackFinding } from "./stack-detector";
import type { AdapterId, Conflict, FileChange, InstallationManifest, OperationResult, SourceFile } from "./types";

const INSTALLER_VERSION = "0.2.0-alpha.1";

export interface CommandOptions {
  target?: string;
  source?: string;
  adapter?: string;
  dryRun?: boolean;
}

export interface LifecycleResult {
  command: string;
  target: string;
  toolkitVersion?: string;
  currentVersion?: string;
  operations: OperationResult[];
  conflicts: Conflict[];
  issues: string[];
  backupDirectory?: string;
  stack: StackFinding[];
  stackWarnings: string[];
  changed: boolean;
}

async function targetRoot(input: string | undefined, create: boolean): Promise<string> {
  const requested = path.resolve(input ?? process.cwd());
  if (create) {
    return canonicalRoot(requested, true);
  }
  try {
    return await canonicalRoot(requested, false);
  } catch (error) {
    if (error instanceof DevkitError && error.code === "INVALID_TARGET") {
      try {
        await stat(requested);
      } catch (statError) {
        if (isMissing(statError)) return requested;
        throw statError;
      }
    }
    throw error;
  }
}

async function sourceRoot(input: string | undefined): Promise<string> {
  const requested = path.resolve(input ?? resolveDefaultSource());
  return canonicalRoot(requested, false);
}

async function getManifest(root: string): Promise<InstallationManifest | undefined> {
  await assertNoSymlinkAncestors(root, MANIFEST_PATH);
  return readManifest(root);
}

async function ensureNoJournal(root: string, dryRun: boolean): Promise<void> {
  await assertNoSymlinkAncestors(root, JOURNAL_PATH);
  const journal = await readManagedFile(root, JOURNAL_PATH);
  if (journal !== undefined) {
    if (dryRun) {
      throw new DevkitError("RECOVERY_REQUIRED", `An interrupted transaction exists at ${JOURNAL_PATH}; dry-run made no changes. Retry without --dry-run to perform digest-checked recovery.`);
    }
    await recoverInterruptedTransaction(root);
  }
}

async function sourceInfo(options: CommandOptions): Promise<{
  root: string;
  version: string;
  files: SourceFile[];
  adapter: AdapterId;
}> {
  const root = await sourceRoot(options.source);
  const adapter = selectAdapter(options.adapter);
  const [version, files] = await Promise.all([
    readToolkitVersion(root),
    collectSourceFiles(root)
  ]);
  return { root, version, files, adapter };
}

function emptyResult(command: string, root: string): LifecycleResult {
  return {
    command,
    target: root,
    operations: [],
    conflicts: [],
    issues: [],
    stack: [],
    stackWarnings: [],
    changed: false
  };
}

async function stackResult(result: LifecycleResult): Promise<LifecycleResult> {
  const detection: StackDetection = await detectStack(result.target);
  result.stack = detection.findings;
  result.stackWarnings.push(...detection.warnings);
  result.issues.push(...detection.warnings);
  return result;
}

function manifestFor(
  version: string,
  adapter: AdapterId,
  files: InstallationManifest["files"]
): InstallationManifest {
  return {
    schema_version: "1.0",
    toolkit_id: "dev-toolkit-v10",
    toolkit_version: version,
    installer_version: INSTALLER_VERSION,
    adapter,
    installed_at: new Date().toISOString(),
    files
  };
}

function ownershipFor(filePath: string): string {
  if (filePath === "AGENTS.md") return "shared-instructions";
  if (filePath.startsWith(".github/")) return "adapter.github-copilot";
  const [, module = "toolkit"] = filePath.split("/");
  return `devkit.${module}`;
}

function manifestContent(manifest: InstallationManifest): Buffer {
  return Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`, "utf8");
}

async function targetExists(root: string, relative: string): Promise<boolean> {
  const content = await readManagedFile(root, relative);
  return content !== undefined;
}

export async function install(options: CommandOptions): Promise<LifecycleResult> {
  const { version, files, adapter } = await sourceInfo(options);
  const root = await targetRoot(options.target, !options.dryRun);
  const result = emptyResult("install", root);
  result.toolkitVersion = version;
  await ensureNoJournal(root, Boolean(options.dryRun));
  const current = await getManifest(root);

  if (current) {
    result.currentVersion = current.toolkit_version;
    if (current.toolkit_version !== version) {
      throw new DevkitError("ALREADY_INSTALLED", `Dev Toolkit ${current.toolkit_version} is installed. Use 'devkit update' to apply ${version}.`);
    }
    for (const file of files) {
      const known = current.files[file.path];
      const digest = await fileDigest(root, file.path);
      if (!known || digest !== known.installed_sha256) {
        result.conflicts.push({ path: file.path, reason: "Existing installation differs from its manifest; preserved." });
      } else {
        result.operations.push({ action: "keep", path: file.path, status: "unchanged" });
      }
    }
    result.operations.push({ action: "install", path: MANIFEST_PATH, status: "unchanged", reason: "already installed" });
    return stackResult(result);
  }

  if (await targetExists(root, MANIFEST_PATH)) {
    throw new DevkitError("MANIFEST_CONFLICT", `A file already exists at ${MANIFEST_PATH}; it was not overwritten.`);
  }

  const changes: FileChange[] = [];
  const records: InstallationManifest["files"] = {};
  for (const file of files) {
    const state = await detectManagedPathState(root, file.path);
    if (state.status !== "missing") {
      result.conflicts.push({ path: file.path, reason: "Unowned project file exists; it was not overwritten." });
      result.operations.push({ action: "create", path: file.path, status: "preserved", reason: "unowned file conflict" });
      continue;
    }
    const content = await readFile(file.absolutePath);
    changes.push({ path: file.path, content });
    records[file.path] = {
      owner: ownershipFor(file.path),
      ownership: "created",
      source_sha256: file.sha256,
      installed_sha256: file.sha256
    };
    result.operations.push({ action: "create", path: file.path, status: options.dryRun ? "planned" : "written" });
  }

  if (result.conflicts.length > 0) {
    result.issues.push("Install stopped before writes because unowned files conflict. Back up or manually merge conflicts, then retry.");
    return stackResult(result);
  }

  const manifest = manifestFor(version, adapter, records);
  changes.push({ path: MANIFEST_PATH, content: manifestContent(manifest) });
  result.operations.push({ action: "create", path: MANIFEST_PATH, status: options.dryRun ? "planned" : "written" });
  await stackResult(result);
  if (!options.dryRun) {
    const transaction = await applyTransaction(root, changes);
    result.backupDirectory = transaction.backupDirectory;
    result.changed = true;
  }
  return result;
}

export async function update(options: CommandOptions): Promise<LifecycleResult> {
  const root = await targetRoot(options.target, false);
  const result = emptyResult("update", root);
  await ensureNoJournal(root, Boolean(options.dryRun));
  const current = await getManifest(root);
  if (!current) {
    throw new DevkitError("NOT_INSTALLED", `No Dev Toolkit installation manifest found at ${MANIFEST_PATH}.`);
  }
  const { version, files, adapter } = await sourceInfo(options);
  result.currentVersion = current.toolkit_version;
  result.toolkitVersion = version;
  const sourceByPath = new Map(files.map((file) => [file.path, file]));
  const nextRecords: InstallationManifest["files"] = {};
  const changes: FileChange[] = [];

  for (const file of files) {
    const known = current.files[file.path];
    const state = await detectManagedPathState(root, file.path, known?.installed_sha256);
    if (!known) {
      if (state.status !== "missing") {
        result.conflicts.push({ path: file.path, reason: "New toolkit path collides with an unowned project file; preserved." });
        result.operations.push({ action: "create", path: file.path, status: "preserved", reason: "unowned file conflict" });
      } else {
        changes.push({ path: file.path, content: await readFile(file.absolutePath) });
        nextRecords[file.path] = {
          owner: ownershipFor(file.path),
          ownership: "created",
          source_sha256: file.sha256,
          installed_sha256: file.sha256
        };
        result.operations.push({ action: "create", path: file.path, status: options.dryRun ? "planned" : "written" });
      }
      continue;
    }
    if (state.status === "missing") {
      result.conflicts.push({ path: file.path, reason: "Previously managed file is missing; user removal preserved." });
      nextRecords[file.path] = known;
      result.operations.push({ action: "update", path: file.path, status: "preserved", reason: "missing managed file" });
      continue;
    }
    const currentDigest = state.digest;
    if (state.status === "modified") {
      result.conflicts.push({ path: file.path, reason: "Managed file was modified; customization preserved." });
      nextRecords[file.path] = known;
      result.operations.push({ action: "update", path: file.path, status: "preserved", reason: "local modifications detected" });
      continue;
    }
    if (currentDigest === file.sha256) {
      nextRecords[file.path] = {
        owner: known.owner,
        ownership: known.ownership,
        source_sha256: file.sha256,
        installed_sha256: currentDigest
      };
      result.operations.push({ action: "keep", path: file.path, status: "unchanged" });
      continue;
    }
    changes.push({ path: file.path, content: await readFile(file.absolutePath) });
    nextRecords[file.path] = {
      owner: known.owner,
      ownership: known.ownership,
      source_sha256: file.sha256,
      installed_sha256: file.sha256
    };
    result.operations.push({ action: "update", path: file.path, status: options.dryRun ? "planned" : "written" });
  }

  for (const [filePath, known] of Object.entries(current.files)) {
    if (sourceByPath.has(filePath)) continue;
    const state = await detectManagedPathState(root, filePath, known.installed_sha256);
    if (state.status === "missing") {
      result.operations.push({ action: "remove-obsolete", path: filePath, status: "unchanged", reason: "already missing" });
      continue;
    }
    if (state.status === "modified") {
      result.conflicts.push({ path: filePath, reason: "Obsolete managed file was modified; customization preserved." });
      nextRecords[filePath] = known;
      result.operations.push({ action: "remove-obsolete", path: filePath, status: "preserved", reason: "local modifications detected" });
      continue;
    }
    changes.push({ path: filePath, delete: true });
    result.operations.push({ action: "remove-obsolete", path: filePath, status: options.dryRun ? "planned" : "deleted" });
  }

  const updatedManifest = manifestFor(version, adapter, nextRecords);
  updatedManifest.installed_at = version === current.toolkit_version ? current.installed_at : updatedManifest.installed_at;
  const manifestBytes = manifestContent(updatedManifest);
  const oldManifestBytes = await readManagedFile(root, MANIFEST_PATH);
  if (!oldManifestBytes) {
    throw new DevkitError("MANIFEST_MISSING", "Installation manifest disappeared during update.");
  }
  if (sha256(oldManifestBytes) !== sha256(manifestBytes)) {
    changes.push({ path: MANIFEST_PATH, content: manifestBytes });
    result.operations.push({ action: "update-manifest", path: MANIFEST_PATH, status: options.dryRun ? "planned" : "written" });
  }

  await stackResult(result);
  if (!options.dryRun && changes.length > 0) {
    const transaction = await applyTransaction(root, changes);
    result.backupDirectory = transaction.backupDirectory;
    result.changed = true;
  }
  return result;
}

export async function uninstall(options: CommandOptions): Promise<LifecycleResult> {
  const root = await targetRoot(options.target, false);
  const result = emptyResult("uninstall", root);
  selectAdapter(options.adapter);
  await ensureNoJournal(root, Boolean(options.dryRun));
  const manifest = await getManifest(root);
  if (!manifest) {
    throw new DevkitError("NOT_INSTALLED", `No Dev Toolkit installation manifest found at ${MANIFEST_PATH}.`);
  }
  result.currentVersion = manifest.toolkit_version;
  const changes: FileChange[] = [];
  for (const [filePath, record] of Object.entries(manifest.files)) {
    const state = await detectManagedPathState(root, filePath, record.installed_sha256);
    if (state.status === "missing") {
      result.operations.push({ action: "remove", path: filePath, status: "unchanged", reason: "already missing" });
      continue;
    }
    if (state.status === "modified") {
      result.conflicts.push({ path: filePath, reason: "Managed file was modified; preserved." });
      result.operations.push({ action: "remove", path: filePath, status: "preserved", reason: "local modifications detected" });
      continue;
    }
    changes.push({ path: filePath, delete: true });
    result.operations.push({ action: "remove", path: filePath, status: options.dryRun ? "planned" : "deleted" });
  }

  changes.push({ path: MANIFEST_PATH, delete: true });
  result.operations.push({ action: "remove-manifest", path: MANIFEST_PATH, status: options.dryRun ? "planned" : "deleted" });
  await stackResult(result);
  if (!options.dryRun) {
    const transaction = await applyTransaction(root, changes);
    result.backupDirectory = transaction.backupDirectory;
    result.changed = true;
  }
  return result;
}

async function validateInstalledYaml(root: string, manifest: InstallationManifest, issues: string[]): Promise<void> {
  for (const filePath of Object.keys(manifest.files)) {
    if (!filePath.startsWith(".devkit/config/") || !/\.(yaml|yml)$/i.test(filePath)) continue;
    const content = await readManagedFile(root, filePath);
    if (content === undefined) continue;
    try {
      loadYaml(content.toString("utf8"));
    } catch {
      issues.push(`Invalid YAML configuration: ${filePath}`);
    }
  }
}

async function validateLinks(root: string, manifest: InstallationManifest, issues: string[]): Promise<void> {
  const markdownFiles = Object.keys(manifest.files).filter((filePath) => filePath.toLowerCase().endsWith(".md"));
  const linkPattern = /\[[^\]]+\]\(([^)]+)\)/g;
  for (const filePath of markdownFiles) {
    const content = await readManagedFile(root, filePath);
    if (content === undefined) continue;
    const text = content.toString("utf8");
    for (const match of text.matchAll(linkPattern)) {
      const target = match[1].trim().split("#", 1)[0];
      if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("//")) continue;
      let decoded: string;
      try {
        decoded = decodeURIComponent(target);
      } catch {
        issues.push(`Invalid internal reference encoding in ${filePath}`);
        continue;
      }
      const absolute = path.resolve(path.dirname(resolveInside(root, filePath)), decoded);
      const relative = path.relative(root, absolute);
      if (relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
        issues.push(`Internal reference escapes the project in ${filePath}`);
        continue;
      }
      try {
        await stat(absolute);
      } catch {
        issues.push(`Broken internal reference in ${filePath}: ${target}`);
      }
    }
  }
}

export async function doctor(options: CommandOptions): Promise<LifecycleResult> {
  selectAdapter(options.adapter);
  const root = await targetRoot(options.target, false);
  const result = emptyResult("doctor", root);
  const nodeMajor = Number(process.versions.node.split(".")[0]);
  if (!Number.isInteger(nodeMajor) || nodeMajor < 20) {
    result.issues.push(`Node.js ${process.versions.node} is unsupported; Node.js 20 or newer is required.`);
  }
  const stack = await detectStack(root);
  result.stack = stack.findings;
  result.stackWarnings.push(...stack.warnings);
  result.issues.push(...stack.warnings);
  let manifest: InstallationManifest | undefined;
  try {
    manifest = await getManifest(root);
  } catch (error) {
    result.issues.push(error instanceof Error ? error.message : "Installation manifest is invalid.");
  }
  if (!manifest) {
    result.issues.push(`Installation manifest is missing or invalid: ${MANIFEST_PATH}`);
    return result;
  }
  result.currentVersion = manifest.toolkit_version;
  const installerComparison = compareVersions(manifest.installer_version, INSTALLER_VERSION);
  if (installerComparison < 0) {
    result.issues.push(`Installer update available: installed ${manifest.installer_version}, current ${INSTALLER_VERSION}.`);
  } else if (installerComparison > 0) {
    result.issues.push(`Installed CLI ${manifest.installer_version} is newer than the running CLI ${INSTALLER_VERSION}.`);
  }

  for (const [filePath, record] of Object.entries(manifest.files)) {
    const digest = await fileDigest(root, filePath);
    if (digest === undefined) {
      result.issues.push(`Managed file is missing: ${filePath}`);
    } else if (digest !== record.installed_sha256) {
      result.conflicts.push({ path: filePath, reason: "Managed file has local modifications." });
    }
  }
  await validateInstalledYaml(root, manifest, result.issues);
  await validateLinks(root, manifest, result.issues);

  if (manifest.adapter === "github-copilot") {
    const adapterFiles = Object.keys(manifest.files);
    if (!adapterFiles.includes(".github/copilot-instructions.md")) {
      result.issues.push("GitHub Copilot workspace instructions are missing from the installation manifest.");
    }
    if (!adapterFiles.some((filePath) => filePath.startsWith(".github/agents/"))) {
      result.issues.push("GitHub Copilot custom-agent profiles are missing from the installation manifest.");
    }
    if (!adapterFiles.some((filePath) => filePath.startsWith(".github/skills/"))) {
      result.issues.push("GitHub Copilot skill entrypoints are missing from the installation manifest.");
    }
  }

  try {
    const { version } = await sourceInfo(options);
    result.toolkitVersion = version;
    const comparison = compareVersions(manifest.toolkit_version, version);
    if (comparison < 0) {
      result.issues.push(`Toolkit update available: installed ${manifest.toolkit_version}, source ${version}.`);
    } else if (comparison > 0) {
      result.issues.push(`Installed toolkit ${manifest.toolkit_version} is newer than source ${version}.`);
    }
  } catch (error) {
    result.issues.push(error instanceof Error ? error.message : "Toolkit source version could not be checked.");
  }

  const journal = await readManagedFile(root, JOURNAL_PATH);
  if (journal !== undefined) {
    result.issues.push(`Interrupted installer transaction requires recovery: ${JOURNAL_PATH}`);
  }
  return result;
}

export async function hasInstallation(root: string): Promise<boolean> {
  return (await getManifest(root)) !== undefined;
}
