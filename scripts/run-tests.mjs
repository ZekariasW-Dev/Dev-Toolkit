import { readdir } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";

async function collect(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await collect(absolute));
    } else if (entry.isFile() && entry.name.endsWith(".test.mjs")) {
      files.push(absolute);
    }
  }
  return files;
}

const tests = (await collect("tests/installer")).sort();
if (tests.length === 0) {
  throw new Error("No installer tests were discovered.");
}

const result = spawnSync(process.execPath, ["--test", ...tests], {
  stdio: "inherit",
  shell: false
});
if (result.error) {
  throw result.error;
}
process.exitCode = result.status ?? 1;
