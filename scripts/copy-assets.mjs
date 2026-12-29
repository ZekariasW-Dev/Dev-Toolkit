import { createHash } from "node:crypto";
import { lstat, mkdir, readFile, readdir, rename, rm, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distribution = path.join(root, "dist");
const output = path.join(root, "dist", "assets");
const assetManifestName = ".devkit-assets-manifest.json";
const maxAssetBytes = 5 * 1024 * 1024;
const maxAssetCount = 5000;
const entries = [
  ".devkit/core",
  ".devkit/config",
  ".devkit/agents",
  ".devkit/skills",
  ".devkit/workflows",
  ".devkit/templates",
  ".github/copilot-instructions.md",
  ".github/instructions",
  ".github/agents",
  ".github/skills",
  ".github/prompts",
  "docs/adapters/GITHUB-COPILOT.md",
  "AGENTS.md"
];

const mappedEntries = [
  [".devkit/templates/installation/project-context.md", ".devkit/memory/project-context.md"],
  [".devkit/templates/installation/decisions.md", ".devkit/memory/decisions.md"]
];

function digest(content) {
  return createHash("sha256").update(content).digest("hex");
}

function safePath(relative) {
  const portable = relative.replace(/\\/g, "/");
  if (!portable || portable.startsWith("/") || portable.split("/").some((part) => part === ".." || part === "." || part === "")) {
    throw new Error(`Unsafe toolkit asset path: ${relative}`);
  }
  return portable;
}

async function assertSafeParents(base, relative) {
  let current = base;
  for (const segment of safePath(relative).split("/")) {
    current = path.join(current, segment);
    try {
      const info = await lstat(current);
      if (info.isSymbolicLink()) throw new Error(`Refusing symbolic-link asset path: ${relative}`);
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
      break;
    }
  }
}

async function collectDirectory(source, relative, files) {
  const children = await readdir(source, { withFileTypes: true });
  children.sort((left, right) => left.name.localeCompare(right.name));
  for (const child of children) {
    const sourcePath = path.join(source, child.name);
    const assetPath = safePath(path.posix.join(relative, child.name));
    const info = await lstat(sourcePath);
    if (info.isSymbolicLink()) throw new Error(`Refusing symbolic link in toolkit source: ${assetPath}`);
    if (info.isDirectory()) {
      await collectDirectory(sourcePath, assetPath, files);
    } else if (info.isFile() && /\.(md|ya?ml)$/i.test(child.name)) {
      if (info.size > maxAssetBytes) throw new Error(`Toolkit asset exceeds the 5 MB limit: ${assetPath}`);
      files.set(assetPath, await readFile(sourcePath));
      if (files.size > maxAssetCount) throw new Error("Toolkit asset source exceeds the 5,000-file limit.");
    }
  }
}

async function collectOutputFiles(directory, relative, result) {
  for (const child of await readdir(directory, { withFileTypes: true })) {
    const sourcePath = path.join(directory, child.name);
    const assetPath = safePath(path.posix.join(relative, child.name));
    if (assetPath === assetManifestName) continue;
    const info = await lstat(sourcePath);
    if (info.isSymbolicLink()) throw new Error(`Refusing symbolic link in generated assets: ${assetPath}`);
    if (info.isDirectory()) {
      await collectOutputFiles(sourcePath, assetPath, result);
    } else if (info.isFile()) {
      result.add(assetPath);
    }
  }
}

try {
  const distributionInfo = await lstat(distribution);
  if (distributionInfo.isSymbolicLink() || !distributionInfo.isDirectory()) {
    throw new Error("Refusing to build assets through a non-directory or symbolic-link dist path.");
  }
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}

await mkdir(distribution, { recursive: true });
try {
  const outputInfo = await lstat(output);
  if (outputInfo.isSymbolicLink() || !outputInfo.isDirectory()) {
    throw new Error("Refusing to replace a non-directory or symbolic-link dist/assets path.");
  }
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}
await mkdir(output, { recursive: true });

const sourceFiles = new Map();
for (const entry of entries) {
  const source = path.join(root, entry);
  const info = await lstat(source);
  if (info.isSymbolicLink()) throw new Error(`Refusing symbolic link in toolkit source: ${entry}`);
  if (info.isDirectory()) {
    await collectDirectory(source, entry, sourceFiles);
  } else if (info.isFile() && /\.(md|ya?ml)$/i.test(entry)) {
    if (info.size > maxAssetBytes) throw new Error(`Toolkit asset exceeds the 5 MB limit: ${entry}`);
    sourceFiles.set(safePath(entry), await readFile(source));
  } else {
    throw new Error(`Unsupported toolkit asset source: ${entry}`);
  }
}
for (const [sourceEntry, targetEntry] of mappedEntries) {
  const source = path.join(root, sourceEntry);
  const info = await lstat(source);
  if (info.isSymbolicLink() || !info.isFile()) {
    throw new Error(`Invalid reusable project memory template: ${sourceEntry}`);
  }
  if (info.size > maxAssetBytes) throw new Error(`Toolkit asset exceeds the 5 MB limit: ${sourceEntry}`);
  sourceFiles.set(safePath(targetEntry), await readFile(source));
}

const assetManifest = path.join(output, assetManifestName);
await assertSafeParents(output, assetManifestName);
let previousFiles = {};
try {
  const previous = JSON.parse(await readFile(assetManifest, "utf8"));
  if (previous.schema_version !== "1.0" || typeof previous.files !== "object" || previous.files === null) {
    throw new Error("Generated asset manifest is invalid; preserve it and inspect dist/assets.");
  }
  previousFiles = previous.files;
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
  if ((await readdir(output)).length > 0) {
    throw new Error("dist/assets contains files not owned by this build; preserve them and resolve the asset conflict.");
  }
}

const existingAssets = new Set();
await collectOutputFiles(output, "", existingAssets);
for (const existing of existingAssets) {
  if (!Object.hasOwn(previousFiles, existing)) {
    throw new Error(`Generated asset directory contains an unowned file; refusing to package it: ${existing}`);
  }
}

for (const [relative, priorDigest] of Object.entries(previousFiles)) {
  safePath(relative);
  if (sourceFiles.has(relative)) continue;
  await assertSafeParents(output, relative);
  try {
    const existing = await readFile(path.join(output, relative));
    if (digest(existing) !== priorDigest) {
      throw new Error(`Generated toolkit asset was modified; refusing to remove it: ${relative}`);
    }
    await unlink(path.join(output, relative));
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
}

const nextFiles = {};
for (const [relative, content] of sourceFiles) {
  await assertSafeParents(output, relative);
  const destination = path.join(output, relative);
  try {
    const existing = await readFile(destination);
    const priorDigest = previousFiles[relative];
    if (!priorDigest || digest(existing) !== priorDigest) {
      throw new Error(`Toolkit asset destination is unowned or modified; refusing to overwrite: ${relative}`);
    }
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
  await mkdir(path.dirname(destination), { recursive: true });
  const temporary = `${destination}.devkit-tmp-${process.pid}`;
  await writeFile(temporary, content, { flag: "wx" });
  try {
    await rename(temporary, destination);
  } catch (error) {
    await rm(temporary, { force: true }).catch(() => undefined);
    throw error;
  }
  nextFiles[relative] = digest(content);
}

const temporaryManifest = `${assetManifest}.devkit-tmp-${process.pid}`;
await writeFile(temporaryManifest, `${JSON.stringify({ schema_version: "1.0", files: nextFiles }, null, 2)}\n`, { flag: "wx" });
await rename(temporaryManifest, assetManifest);
