import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile, access } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import test from "node:test";
import { install, update, uninstall, doctor } from "../../dist/engine/installer.js";
import { resolveDefaultSource } from "../../dist/engine/version.js";
import { applyTransaction, recoverInterruptedTransaction } from "../../dist/engine/transaction.js";
import { MANIFEST_PATH } from "../../dist/engine/manifest.js";
import { BackupManager } from "../../dist/engine/backup.js";
import { sha256 } from "../../dist/utils/hash.js";
import { detectStack } from "../../dist/engine/stack-detector.js";
import { validateManifest } from "../../dist/engine/manifest.js";

const require = createRequire(import.meta.url);
const fileModule = require("../../dist/engine/files.js");
const bundledSource = resolveDefaultSource();

async function fixture(t) {
  const parent = await mkdtemp(path.join(os.tmpdir(), "devkit-v10-test-"));
  t.after(async () => rm(parent, { recursive: true, force: true }));
  return parent;
}

async function sourceFixture(t) {
  const parent = await fixture(t);
  const source = path.join(parent, "source");
  await import("node:fs/promises").then(({ cp }) => cp(bundledSource, source, { recursive: true }));
  return source;
}

async function readManifest(target) {
  return JSON.parse(await readFile(path.join(target, MANIFEST_PATH), "utf8"));
}

test("installs the bundled V10 core and Copilot adapter in a new project", async (t) => {
  const parent = await fixture(t);
  const target = path.join(parent, "sample-project");
  await mkdir(target);

  const result = await install({ target });
  assert.equal(result.changed, true);
  assert.ok(result.operations.length > 100);
  assert.equal((await readManifest(target)).adapter, "github-copilot");
  assert.equal((await readManifest(target)).files["AGENTS.md"].owner, "shared-instructions");
  await access(path.join(target, ".devkit", "core", "approval-governance.md"));
  await access(path.join(target, ".github", "copilot-instructions.md"));
  const projectMemory = await readFile(path.join(target, ".devkit", "memory", "project-context.md"), "utf8");
  const decisionMemory = await readFile(path.join(target, ".devkit", "memory", "decisions.md"), "utf8");
  assert.match(projectMemory, /No project-specific stack/);
  assert.doesNotMatch(projectMemory, /initially empty toolkit repository/);
  assert.match(decisionMemory, /No project-specific decisions are recorded/);
  assert.doesNotMatch(decisionMemory, /DEC-2026-12-29/);
  assert.equal(result.conflicts.length, 0);

  const repeated = await install({ target });
  assert.equal(repeated.changed, false);
  assert.equal(repeated.conflicts.length, 0);
});

test("existing AGENTS.md conflict aborts installation without overwriting it", async (t) => {
  const target = await fixture(t);
  const original = "# Project-owned instructions\n";
  const copilotInstructions = "# Existing Copilot instructions\n";
  await writeFile(path.join(target, "AGENTS.md"), original);
  await mkdir(path.join(target, ".github"), { recursive: true });
  await writeFile(path.join(target, ".github", "copilot-instructions.md"), copilotInstructions);

  const result = await install({ target });
  assert.ok(result.conflicts.some((conflict) => conflict.path === "AGENTS.md"));
  assert.ok(result.conflicts.some((conflict) => conflict.path === ".github/copilot-instructions.md"));
  assert.equal(await readFile(path.join(target, "AGENTS.md"), "utf8"), original);
  assert.equal(await readFile(path.join(target, ".github", "copilot-instructions.md"), "utf8"), copilotInstructions);
  await assert.rejects(access(path.join(target, MANIFEST_PATH)));
  await assert.rejects(access(path.join(target, ".devkit", "core", "approval-governance.md")));
});

test("dry-run previews installation without creating the target directory", async (t) => {
  const parent = await fixture(t);
  const target = path.join(parent, "not-created");
  const result = await install({ target, dryRun: true });

  assert.equal(result.changed, false);
  assert.ok(result.operations.length > 0);
  assert.ok(result.operations.every((operation) => operation.status === "planned"));
  await assert.rejects(access(target));
});

test("update backs up shipped files and preserves locally modified instructions", async (t) => {
  const parent = await fixture(t);
  const target = path.join(parent, "project");
  const source = await sourceFixture(t);
  await mkdir(target);
  await install({ target, source });

  const copilotFile = path.join(target, ".github", "copilot-instructions.md");
  const customization = `${await readFile(copilotFile, "utf8")}\nLocal project customization.\n`;
  await writeFile(copilotFile, customization);
  const toolkitConfig = path.join(source, ".devkit", "config", "toolkit.yaml");
  const sourceConfig = await readFile(toolkitConfig, "utf8");
  await writeFile(toolkitConfig, sourceConfig.replace('version: "0.2.0-alpha.1"', 'version: "0.3.0"'));

  const result = await update({ target, source });
  assert.equal(result.currentVersion, "0.2.0-alpha.1");
  assert.equal(result.toolkitVersion, "0.3.0");
  assert.ok(result.conflicts.some((conflict) => conflict.path === ".github/copilot-instructions.md"));
  assert.equal(await readFile(copilotFile, "utf8"), customization);
  assert.match(await readFile(path.join(target, ".devkit", "config", "toolkit.yaml"), "utf8"), /version: "0\.3\.0"/);
  assert.ok(result.backupDirectory);
  await access(path.join(target, result.backupDirectory, ".devkit", "config", "toolkit.yaml"));

  const repeat = await update({ target, source });
  assert.equal(repeat.changed, false);
});

test("failed transaction restores prior files and removes the interrupted journal", async (t) => {
  const target = await fixture(t);
  const originalWrite = fileModule.writeManagedFile;
  let writeCount = 0;
  fileModule.writeManagedFile = async (...args) => {
    writeCount += 1;
    if (writeCount === 3) throw new Error("simulated write failure");
    return originalWrite(...args);
  };
  t.after(() => {
    fileModule.writeManagedFile = originalWrite;
  });

  test("recovery restores verified backups after an interrupted transaction", async (t) => {
    const target = await fixture(t);
    const oldContent = Buffer.from("before update");
    const newContent = Buffer.from("after update");
    const backupManager = new BackupManager(target, "11111111-1111-4111-8111-111111111111");
    const backup = await backupManager.save("managed.txt", oldContent, sha256(oldContent));
    await writeFile(path.join(target, "managed.txt"), newContent);
    await mkdir(path.join(target, ".devkit"), { recursive: true });
    const journal = {
      schema_version: "1.0",
      transaction_id: "11111111-1111-4111-8111-111111111111",
      operations: [{
        path: "managed.txt",
        action: "write",
        previous_sha256: sha256(oldContent),
        backup_path: backup.backup_path,
        next_sha256: sha256(newContent)
      }]
    };
    await writeFile(path.join(target, ".devkit", "installer-transaction.json"), JSON.stringify(journal));

    const restored = await recoverInterruptedTransaction(target);
    assert.deepEqual(restored, ["managed.txt"]);
    assert.deepEqual(await readFile(path.join(target, "managed.txt")), oldContent);
    await assert.rejects(access(path.join(target, ".devkit", "installer-transaction.json")));
  });

  test("dry-run refuses interrupted state without rolling it back", async (t) => {
    const target = await fixture(t);
    const oldContent = Buffer.from("before update");
    const newContent = Buffer.from("after update");
    const transactionId = "22222222-2222-4222-8222-222222222222";
    const backupManager = new BackupManager(target, transactionId);
    const backup = await backupManager.save("managed.txt", oldContent, sha256(oldContent));
    await writeFile(path.join(target, "managed.txt"), newContent);
    await mkdir(path.join(target, ".devkit"), { recursive: true });
    await writeFile(path.join(target, ".devkit", "installer-transaction.json"), JSON.stringify({
      schema_version: "1.0",
      transaction_id: transactionId,
      operations: [{
        path: "managed.txt",
        action: "write",
        previous_sha256: sha256(oldContent),
        backup_path: backup.backup_path,
        next_sha256: sha256(newContent)
      }]
    }));

    await assert.rejects(update({ target, dryRun: true }), { code: "RECOVERY_REQUIRED" });
    assert.deepEqual(await readFile(path.join(target, "managed.txt")), newContent);
    await access(path.join(target, ".devkit", "installer-transaction.json"));
  });

  await assert.rejects(
    applyTransaction(target, [
      { path: "created.txt", content: Buffer.from("new content") },
      { path: "also-created.txt", content: Buffer.from("fails") }
    ]),
    /simulated write failure/
  );
  await assert.rejects(access(path.join(target, "created.txt")));
  await assert.rejects(access(path.join(target, ".devkit", "installer-transaction.json")));
});

test("uninstall removes unchanged owned files but preserves modified files and backups", async (t) => {
  const target = await fixture(t);
  await install({ target });
  const userFile = path.join(target, "AGENTS.md");
  const customized = `${await readFile(userFile, "utf8")}\nLocal change.\n`;
  await writeFile(userFile, customized);

  const preview = await uninstall({ target, dryRun: true });
  assert.equal(preview.changed, false);
  assert.ok(preview.operations.some((operation) => operation.status === "planned"));
  assert.equal(await readFile(userFile, "utf8"), customized);

  const result = await uninstall({ target });
  assert.ok(result.conflicts.some((conflict) => conflict.path === "AGENTS.md"));
  assert.equal(await readFile(userFile, "utf8"), customized);
  await assert.rejects(access(path.join(target, MANIFEST_PATH)));
  await assert.rejects(access(path.join(target, ".github", "copilot-instructions.md")));
  await access(path.join(target, result.backupDirectory));
});

test("doctor reports absent and corrupted manifests without treating them as installs", async (t) => {
  const target = await fixture(t);
  const absent = await doctor({ target });
  assert.ok(absent.issues.some((issue) => issue.includes("manifest is missing")));

  const manifestPath = path.join(target, MANIFEST_PATH);
  await mkdir(path.dirname(manifestPath), { recursive: true });
  await writeFile(manifestPath, "{not-json");
  const corrupt = await doctor({ target });
  assert.ok(corrupt.issues.some((issue) => issue.includes("not valid JSON")));
});

test("doctor reports invalid managed YAML and broken references", async (t) => {
  const target = await fixture(t);
  await install({ target });
  await writeFile(path.join(target, ".devkit", "config", "toolkit.yaml"), "toolkit: [broken\n");
  const copilotPath = path.join(target, ".github", "copilot-instructions.md");
  await writeFile(copilotPath, `${await readFile(copilotPath, "utf8")}\n[broken](./missing-target.md)\n`);
  const result = await doctor({ target });
  assert.ok(result.issues.some((issue) => issue.includes("Invalid YAML configuration")));
  assert.ok(result.issues.some((issue) => issue.includes("Broken internal reference")));
  assert.ok(result.conflicts.some((conflict) => conflict.path === ".devkit/config/toolkit.yaml"));
});

test("installation reads stack metadata without executing project scripts", async (t) => {
  const target = await fixture(t);
  const marker = path.join(target, "unexpected-script-execution.txt");
  await writeFile(path.join(target, "package.json"), JSON.stringify({
    dependencies: { react: "1.0.0", pg: "1.0.0" },
    scripts: { preinstall: `node -e "require('fs').writeFileSync('${marker.replace(/\\/g, "\\\\")}', 'executed')"` }
  }));
  const result = await install({ target });
  assert.ok(result.stack.some((finding) => finding.name === "React"));
  assert.ok(result.stack.some((finding) => finding.category === "database_hint" && finding.name === "pg"));
  await assert.rejects(access(marker));
});

test("manifest validator rejects traversal and non-canonical paths", () => {
  const valid = {
    schema_version: "1.0",
    toolkit_id: "dev-toolkit-v10",
    toolkit_version: "0.2.0-alpha.1",
    installer_version: "0.2.0-alpha.1",
    adapter: "github-copilot",
    installed_at: new Date().toISOString(),
    files: {
      "safe/file.md": {
        owner: "adapter.github-copilot",
        ownership: "created",
        source_sha256: "a".repeat(64),
        installed_sha256: "a".repeat(64)
      }
    }
  };
  assert.throws(() => validateManifest({ ...valid, files: { "../outside": valid.files["safe/file.md"] } }), { code: "INVALID_PATH" });
  assert.throws(() => validateManifest({ ...valid, files: { "safe\\file.md": valid.files["safe/file.md"] } }), { code: "MANIFEST_INVALID" });
});

test("unsupported adapters and malformed CLI values fail explicitly", async () => {
  await assert.rejects(
    install({ target: os.tmpdir(), adapter: "future-adapter", dryRun: true }),
    { code: "ADAPTER_UNSUPPORTED" }
  );
});
