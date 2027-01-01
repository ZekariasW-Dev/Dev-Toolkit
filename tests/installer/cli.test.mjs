import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cp, mkdtemp, readFile, rm, writeFile, access } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { resolveDefaultSource } from "../../dist/engine/version.js";
import { MANIFEST_PATH } from "../../dist/engine/manifest.js";
import { parseArguments } from "../../dist/cli/args.js";

const cli = path.resolve("dist/cli/index.js");

function run(args) {
  return spawnSync(process.execPath, [cli, ...args], {
    encoding: "utf8",
    shell: false
  });
}

test("CLI validates command and option arguments", () => {
  assert.throws(() => parseArguments(["remove"]), { code: "INVALID_COMMAND" });
  assert.throws(() => parseArguments(["install", "--target"]), { code: "INVALID_ARGUMENT" });
  assert.throws(() => parseArguments(["doctor", "--yes"]), { code: "INVALID_ARGUMENT" });
  assert.throws(() => parseArguments(["uninstall", "--source", "somewhere"]), { code: "INVALID_ARGUMENT" });
});

test("JSON mutation requires explicit non-interactive confirmation", async (t) => {
  const parent = await mkdtemp(path.join(os.tmpdir(), "devkit-cli-json-"));
  t.after(async () => rm(parent, { recursive: true, force: true }));
  const result = run(["install", "--target", path.join(parent, "project"), "--json"]);
  assert.equal(result.status, 1);
  assert.equal(JSON.parse(result.stderr).code, "CONFIRMATION_REQUIRED");
});

test("built CLI installs, updates, diagnoses, and uninstalls a temporary project", async (t) => {
  const parent = await mkdtemp(path.join(os.tmpdir(), "devkit-cli-e2e-"));
  t.after(async () => rm(parent, { recursive: true, force: true }));
  const target = path.join(parent, "sample");
  const source = path.join(parent, "source");
  await cp(resolveDefaultSource(), source, { recursive: true });

  const installResult = run(["install", "--target", target, "--yes", "--json"]);
  assert.equal(installResult.status, 0, installResult.stderr || installResult.stdout);
  assert.equal(JSON.parse(installResult.stdout).command, "install");
  await access(path.join(target, MANIFEST_PATH));

  const configPath = path.join(source, ".devkit", "config", "toolkit.yaml");
  const config = await readFile(configPath, "utf8");
  await writeFile(configPath, config.replace('version: "0.2.0-alpha.1"', 'version: "0.3.0"'));
  const updateResult = run(["update", "--target", target, "--source", source, "--yes"]);
  assert.equal(updateResult.status, 0, updateResult.stderr || updateResult.stdout);
  assert.match(updateResult.stdout, /Source version: 0\.3\.0/);

  const doctorResult = run(["doctor", "--target", target, "--source", source, "--json"]);
  assert.equal(doctorResult.status, 0, doctorResult.stderr || doctorResult.stdout);
  assert.equal(JSON.parse(doctorResult.stdout).currentVersion, "0.3.0");

  const uninstallResult = run(["uninstall", "--target", target, "--yes"]);
  assert.equal(uninstallResult.status, 0, uninstallResult.stderr || uninstallResult.stdout);
  await assert.rejects(access(path.join(target, MANIFEST_PATH)));
  await assert.rejects(access(path.join(target, ".github", "copilot-instructions.md")));
  await access(path.join(target, ".devkit", "installer-backups"));
});
test("CLI displays detected stack version provenance in text and JSON output", () => {
  const target = path.resolve("tests/fixtures/e2e/expo-app");
  const textResult = run(["doctor", "--target", target]);
  assert.equal(textResult.status, 2, textResult.stderr || textResult.stdout);
  assert.match(
    textResult.stdout,
    /Expo \[framework\] \| Version: ~53\.0\.0 \(declared; source: package\.json\)/
  );
  const jsonResult = run(["doctor", "--target", target, "--json"]);
  assert.equal(jsonResult.status, 2, jsonResult.stderr || jsonResult.stdout);
  const result = JSON.parse(jsonResult.stdout);
  const expo = result.stack.find((item) => item.name === "Expo");
  assert.ok(expo, "Expo should be detected");
  assert.equal(expo.version, "~53.0.0");
  assert.equal(expo.versionKind, "declared");
  assert.equal(expo.versionSource, "package.json");
});
test("CLI displays detected stack version provenance in text and JSON output", () => {
  const target = path.resolve("tests/fixtures/e2e/expo-app");
  const textResult = run(["doctor", "--target", target]);
  assert.equal(textResult.status, 2, textResult.stderr || textResult.stdout);
  assert.match(
    textResult.stdout,
    /Expo \[framework\] \| Version: ~53\.0\.0 \(declared; source: package\.json\)/
  );
  const jsonResult = run(["doctor", "--target", target, "--json"]);
  assert.equal(jsonResult.status, 2, jsonResult.stderr || jsonResult.stdout);
  const result = JSON.parse(jsonResult.stdout);
  const expo = result.stack.find((item) => item.name === "Expo");
  assert.ok(expo, "Expo should be detected");
  assert.equal(expo.version, "~53.0.0");
  assert.equal(expo.versionKind, "declared");
  assert.equal(expo.versionSource, "package.json");
});
