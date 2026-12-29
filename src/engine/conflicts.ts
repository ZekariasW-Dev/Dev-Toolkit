import { sha256 } from "../utils/hash";
import { readManagedFile } from "./files";

export type ManagedPathState =
  | { status: "missing" }
  | { status: "unowned"; digest: string }
  | { status: "unchanged"; digest: string }
  | { status: "modified"; digest: string };

export async function detectManagedPathState(
  root: string,
  filePath: string,
  expectedDigest?: string
): Promise<ManagedPathState> {
  const content = await readManagedFile(root, filePath);
  if (content === undefined) {
    return { status: "missing" };
  }
  const digest = sha256(content);
  if (expectedDigest === undefined) {
    return { status: "unowned", digest };
  }
  return digest === expectedDigest
    ? { status: "unchanged", digest }
    : { status: "modified", digest };
}
