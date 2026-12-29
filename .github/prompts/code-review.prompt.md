---
name: code-review
description: Review a change for actionable correctness, regression, security, and verification issues without modifying it.
argument-hint: '[diff, files, or change scope]'
agent: agent
---

**Local harness only.** In Copilot Agent Mode, select the V10 Security Reviewer for a security-focused review or use the Code Review skill entrypoint.

Read `.devkit/workflows/code-review.md` and `.devkit/skills/code-review.md`. Inspect the complete authorized diff and relevant callers, tests, and conventions. Report actionable findings first, ordered by severity, with evidence and exact locations. Do not edit files. State checks actually run and review limitations; distinguish confirmed defects from suggestions and hypotheses.
