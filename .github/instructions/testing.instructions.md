---
name: Testing
description: Use for test code, test fixtures, test plans, or validation changes.
applyTo: '**/tests/**, **/test/**, **/*.test.*, **/*.spec.*, **/*_test.*'
---

Use the project-declared test framework, fixtures, and commands; inspect them before editing. Follow the canonical [automated testing skill](../../.devkit/skills/automated-testing.md) and [testing workflow](../../.devkit/workflows/testing.md).

Prefer deterministic, isolated tests that fail for the intended regression. Use synthetic or disposable data. Do not weaken unrelated assertions or count skipped, blocked, or unrun tests as passes.
