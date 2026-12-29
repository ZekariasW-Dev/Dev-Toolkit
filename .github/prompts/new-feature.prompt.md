---
name: new-feature
description: Plan and implement a scoped feature in small, verified increments with relevant regression checks.
argument-hint: '[feature request]'
agent: agent
---

**Local harness only.** In Copilot Agent Mode, use the Feature Development skill entrypoint and follow `.devkit/workflows/new-feature.md`.

Read `AGENTS.md`, inspect repository state and actual stack, then clarify acceptance criteria, non-goals, and unresolved assumptions. Inspect affected modules and current behavior; choose only relevant canonical skills. Plan dependencies and file ownership, implement the smallest increments, add focused tests, review security and regressions, and inspect the final diff. Do not deploy. Report exact validation commands/results, failures, and required approvals.
