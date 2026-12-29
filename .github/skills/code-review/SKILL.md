---
name: code-review
description: Use when reviewing a change for correctness, regressions, security, maintainability, or missing verification without expanding its scope.
---

# V10 Code Review

1. Read the canonical [code review skill](../../../.devkit/skills/code-review.md) and [code review workflow](../../../.devkit/workflows/code-review.md).
2. Establish review scope and inspect the complete diff, relevant callers/tests, project conventions, and applicable security policies.
3. Prioritize actionable findings by severity and evidence; distinguish defects from preferences and report file/location, impact, and rationale.
4. Do not modify the change unless explicitly asked to implement fixes. Do not claim tests were run unless verified.
5. Report findings first, then checks performed, scope limitations, and residual risks.
