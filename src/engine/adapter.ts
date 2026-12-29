import { DevkitError } from "../utils/errors";
import type { AdapterId } from "./types";

export function selectAdapter(value: string | undefined): AdapterId {
  const selected = value ?? "github-copilot";
  if (selected !== "github-copilot") {
    throw new DevkitError(
      "ADAPTER_UNSUPPORTED",
      `Adapter '${selected}' is not implemented. Supported adapter: github-copilot.`
    );
  }
  return selected;
}
