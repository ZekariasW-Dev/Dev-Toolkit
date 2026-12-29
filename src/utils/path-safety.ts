import path from "node:path";
import { lstat, mkdir, realpath } from "node:fs/promises";
import { DevkitError } from "./errors";

const RESERVED_WINDOWS_NAMES = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?$/i;

export function normalizeRelativePath(input: string): string {
  if (!input || input.includes("\0")) {
    throw new DevkitError("INVALID_PATH", "Managed path is empty or contains an invalid character.");
  }
  const portable = input.replace(/\\/g, "/");
  if (portable.startsWith("/") || /^[a-zA-Z]:/.test(portable)) {
    throw new DevkitError("INVALID_PATH", `Managed path must be relative: ${input}`);
  }
  const parts = portable.split("/");
  if (parts.some((part) => part === ".." || part === "." || part === "")) {
    throw new DevkitError("INVALID_PATH", `Managed path contains an unsafe segment: ${input}`);
  }
  if (parts.some((part) =>
    part.length > 255 ||
    part.includes(":") ||
    /[. ]$/.test(part) ||
    RESERVED_WINDOWS_NAMES.test(part.replace(/[ .]+$/g, ""))
  )) {
    throw new DevkitError("INVALID_PATH", `Managed path contains a non-portable or reserved segment: ${input}`);
  }
  if (portable.length > 1024) {
    throw new DevkitError("INVALID_PATH", "Managed path exceeds the supported portable path length.");
  }
  return parts.join("/");
}

export function resolveInside(root: string, relative: string): string {
  const safeRelative = normalizeRelativePath(relative);
  const absoluteRoot = path.resolve(root);
  const absolute = path.resolve(absoluteRoot, ...safeRelative.split("/"));
  const relativeToRoot = path.relative(absoluteRoot, absolute);
  if (
    relativeToRoot === "" ||
    relativeToRoot === ".." ||
    relativeToRoot.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativeToRoot)
  ) {
    throw new DevkitError("PATH_ESCAPE", `Path escapes the selected project: ${relative}`);
  }
  return absolute;
}

export async function canonicalRoot(input: string, create: boolean): Promise<string> {
  const absolute = path.resolve(input);
  if (create) {
    await mkdir(absolute, { recursive: true });
  }
  try {
    const info = await lstat(absolute);
    if (!info.isDirectory()) {
      throw new DevkitError("INVALID_TARGET", "Target path is not a directory.");
    }
    return await realpath(absolute);
  } catch (error) {
    if (isMissing(error)) {
      throw new DevkitError("INVALID_TARGET", "Target directory does not exist.");
    }
    throw error;
  }
}

export async function assertNoSymlinkAncestors(root: string, relative: string): Promise<void> {
  const safeRelative = normalizeRelativePath(relative);
  let current = root;
  const segments = safeRelative.split("/");
  for (const segment of segments.slice(0, -1)) {
    current = path.join(current, segment);
    try {
      const info = await lstat(current);
      if (info.isSymbolicLink()) {
        throw new DevkitError("SYMLINK_PATH", `Refusing to follow a symbolic link in managed path: ${safeRelative}`);
      }
      if (!info.isDirectory()) {
        throw new DevkitError("INVALID_PATH", `A managed path parent is not a directory: ${safeRelative}`);
      }
    } catch (error) {
      if (!isMissing(error)) {
        throw error;
      }
      break;
    }
  }
  const leaf = path.join(root, ...segments);
  try {
    const info = await lstat(leaf);
    if (info.isSymbolicLink()) {
      throw new DevkitError("SYMLINK_PATH", `Refusing to read or replace a symbolic link: ${safeRelative}`);
    }
  } catch (error) {
    if (!isMissing(error)) {
      throw error;
    }
  }
}

export async function ensureSafeParentDirectories(root: string, relative: string): Promise<void> {
  const safeRelative = normalizeRelativePath(relative);
  let current = root;
  for (const segment of safeRelative.split("/").slice(0, -1)) {
    current = path.join(current, segment);
    try {
      await mkdir(current);
    } catch (error) {
      if (typeof error !== "object" || error === null || !("code" in error) || error.code !== "EEXIST") {
        if (!isMissing(error)) throw error;
      }
    }
    const info = await lstat(current);
    if (info.isSymbolicLink() || !info.isDirectory()) {
      throw new DevkitError("SYMLINK_PATH", `Refusing unsafe parent directory in managed path: ${safeRelative}`);
    }
  }
}

export function isMissing(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT";
}
