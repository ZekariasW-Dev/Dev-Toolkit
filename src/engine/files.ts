import { lstat, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { DevkitError } from "../utils/errors";
import { sha256 } from "../utils/hash";
import { assertNoSymlinkAncestors, ensureSafeParentDirectories, isMissing, normalizeRelativePath, resolveInside } from "../utils/path-safety";
import type { SourceFile } from "./types";

const INCLUDED_DIRECTORIES = [
  ".devkit/core",
  ".devkit/config",
  ".devkit/agents",
  ".devkit/skills",
  ".devkit/workflows",
  ".devkit/templates",
  ".github/instructions",
  ".github/agents",
  ".github/skills",
  ".github/prompts"
];

const INCLUDED_FILES = [
  "AGENTS.md",
  ".github/copilot-instructions.md",
  "docs/adapters/GITHUB-COPILOT.md"
];

const MAPPED_FILES: Array<{ source: string; target: string }> = [
  {
    source: ".devkit/templates/installation/project-context.md",
    target: ".devkit/memory/project-context.md"
  },
  {
    source: ".devkit/templates/installation/decisions.md",
    target: ".devkit/memory/decisions.md"
  }
];

const INSTALLABLE_EXTENSIONS = /\.(md|ya?ml)$/i;
const MAX_SOURCE_FILE_SIZE = 5 * 1024 * 1024;
const MAX_SOURCE_FILE_COUNT = 5000;

async function walk(sourceRoot: string, directory: string, files: SourceFile[]): Promise<void> {
  const entries = await readdir(directory, { withFileTypes: true });
  entries.sort((left, right) => left.name.localeCompare(right.name));
  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);
    const relative = normalizeRelativePath(path.relative(sourceRoot, absolutePath).split(path.sep).join("/"));
    const info = await lstat(absolutePath);
    if (info.isSymbolicLink()) {
      throw new DevkitError("SOURCE_SYMLINK", `Toolkit source contains a symbolic link: ${relative}`);
    }
    if (info.isDirectory()) {
      await walk(sourceRoot, absolutePath, files);
    } else if (info.isFile() && INSTALLABLE_EXTENSIONS.test(entry.name)) {
      if (info.size > MAX_SOURCE_FILE_SIZE) {
        throw new DevkitError("SOURCE_TOO_LARGE", `Toolkit source file exceeds the 5 MB limit: ${relative}`);
      }
      files.push({ path: relative, absolutePath, sha256: sha256(await readFile(absolutePath)) });
      if (files.length > MAX_SOURCE_FILE_COUNT) {
        throw new DevkitError("SOURCE_TOO_LARGE", "Toolkit source exceeds the 5,000-file safety limit.");
      }
    }
  }
}

export async function collectSourceFiles(sourceRoot: string): Promise<SourceFile[]> {
  const files: SourceFile[] = [];
  for (const relative of INCLUDED_FILES) {
    await assertNoSymlinkAncestors(sourceRoot, relative);
    const absolutePath = resolveInside(sourceRoot, relative);
    try {
      const info = await lstat(absolutePath);
      if (info.isSymbolicLink()) {
        throw new DevkitError("SOURCE_SYMLINK", `Toolkit source contains a symbolic link: ${relative}`);
      }
      if (info.isFile()) {
        if (info.size > MAX_SOURCE_FILE_SIZE) {
          throw new DevkitError("SOURCE_TOO_LARGE", `Toolkit source file exceeds the 5 MB limit: ${relative}`);
        }
        files.push({ path: relative, absolutePath, sha256: sha256(await readFile(absolutePath)) });
      } else {
        throw new DevkitError("SOURCE_INVALID", `Expected a toolkit source file: ${relative}`);
      }
    } catch (error) {
      if (isMissing(error)) {
        throw new DevkitError("SOURCE_INCOMPLETE", `Toolkit source is missing required file: ${relative}`);
      }
      throw error;
    }
  }

  for (const mapping of MAPPED_FILES) {
    await assertNoSymlinkAncestors(sourceRoot, mapping.source);
    const absolutePath = resolveInside(sourceRoot, mapping.source);
    let info;
    try {
      info = await lstat(absolutePath);
    } catch (error) {
      if (isMissing(error)) {
        throw new DevkitError("SOURCE_INCOMPLETE", `Toolkit source is missing reusable project template: ${mapping.source}`);
      }
      throw error;
    }
    if (!info.isFile() || info.isSymbolicLink() || !INSTALLABLE_EXTENSIONS.test(mapping.source)) {
      throw new DevkitError("SOURCE_INVALID", `Toolkit project template is not a regular text file: ${mapping.source}`);
    }
    if (info.size > MAX_SOURCE_FILE_SIZE) {
      throw new DevkitError("SOURCE_TOO_LARGE", `Toolkit source file exceeds the 5 MB limit: ${mapping.source}`);
    }
    files.push({
      path: normalizeRelativePath(mapping.target),
      absolutePath,
      sha256: sha256(await readFile(absolutePath))
    });
  }

  for (const relative of INCLUDED_DIRECTORIES) {
    await assertNoSymlinkAncestors(sourceRoot, relative);
    const absolutePath = resolveInside(sourceRoot, relative);
    try {
      const info = await lstat(absolutePath);
      if (info.isSymbolicLink() || !info.isDirectory()) {
        throw new DevkitError("SOURCE_INVALID", `Expected a toolkit source directory: ${relative}`);
      }
      await walk(sourceRoot, absolutePath, files);
    } catch (error) {
      if (isMissing(error)) {
        throw new DevkitError("SOURCE_INCOMPLETE", `Toolkit source is missing required directory: ${relative}`);
      }
      throw error;
    }
  }

  const seen = new Set<string>();
  const folded = new Set<string>();
  for (const file of files) {
    const normalized = normalizeRelativePath(file.path);
    const caseKey = normalized.toLocaleLowerCase("en-US");
    if (seen.has(normalized) || folded.has(caseKey)) {
      throw new DevkitError("SOURCE_COLLISION", `Toolkit source has duplicate or case-colliding paths: ${normalized}`);
    }
    seen.add(normalized);
    folded.add(caseKey);
  }
  return files.sort((left, right) => left.path.localeCompare(right.path));
}

export async function readManagedFile(root: string, relative: string): Promise<Buffer | undefined> {
  await assertNoSymlinkAncestors(root, relative);
  const absolute = resolveInside(root, relative);
  try {
    const info = await lstat(absolute);
    if (!info.isFile()) {
      throw new DevkitError("INVALID_PATH", `Managed path is not a regular file: ${relative}`);
    }
    return await readFile(absolute);
  } catch (error) {
    if (isMissing(error)) {
      return undefined;
    }
    throw error;
  }
}

export async function writeManagedFile(root: string, relative: string, content: Buffer): Promise<void> {
  await assertNoSymlinkAncestors(root, relative);
  const absolute = resolveInside(root, relative);
  const parent = path.dirname(absolute);
  await ensureSafeParentDirectories(root, relative);
  await assertNoSymlinkAncestors(root, relative);
  const temporary = path.join(parent, `.devkit-tmp-${randomUUID()}`);
  try {
    await writeFile(temporary, content, { flag: "wx" });
    await rename(temporary, absolute);
  } catch (error) {
    try {
      await rm(temporary, { force: true });
    } catch (cleanupError) {
      throw new DevkitError(
        "TEMP_CLEANUP_FAILED",
        `File write failed and its temporary file could not be removed at ${temporary}: ${cleanupError instanceof Error ? cleanupError.message : "cleanup error"}`
      );
    }
    throw error;
  }
}

export async function deleteManagedFile(root: string, relative: string): Promise<void> {
  await assertNoSymlinkAncestors(root, relative);
  const absolute = resolveInside(root, relative);
  try {
    await rm(absolute);
  } catch (error) {
    if (!isMissing(error)) {
      throw error;
    }
  }
}

export async function fileDigest(root: string, relative: string): Promise<string | undefined> {
  const content = await readManagedFile(root, relative);
  return content === undefined ? undefined : sha256(content);
}
