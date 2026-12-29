import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { normalizeRelativePath, resolveInside } from "../../dist/utils/path-safety.js";

test("managed paths normalize portable separators and reject traversal", () => {
  assert.equal(normalizeRelativePath(".devkit\\core\\policy.md"), ".devkit/core/policy.md");
  assert.throws(() => normalizeRelativePath("../outside.txt"), { code: "INVALID_PATH" });
  assert.throws(() => normalizeRelativePath("C:\\outside.txt"), { code: "INVALID_PATH" });
  assert.throws(() => normalizeRelativePath("\\\\server\\share\\outside.txt"), { code: "INVALID_PATH" });
  assert.throws(() => normalizeRelativePath("folder/CON.txt"), { code: "INVALID_PATH" });
  assert.throws(() => normalizeRelativePath("folder/file.txt:stream"), { code: "INVALID_PATH" });
  assert.throws(() => normalizeRelativePath("folder/trailing-dot."), { code: "INVALID_PATH" });
});

test("resolved managed paths stay inside Windows, macOS, and Linux-style project roots", () => {
  const project = path.resolve("temporary-project");
  assert.equal(
    resolveInside(project, ".devkit/config/toolkit.yaml"),
    path.join(project, ".devkit", "config", "toolkit.yaml")
  );
  assert.throws(() => resolveInside(project, "../../outside.txt"), { code: "INVALID_PATH" });
  assert.throws(() => resolveInside(project, "C:\\outside.txt"), { code: "INVALID_PATH" });
});
