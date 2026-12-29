---
name: debugging
description: Use when investigating a reproducible defect, test failure, or unexpected behavior and a bounded evidence-based repair is needed.
---

# V10 Debugging and Repair

1. Read the canonical [debugging and repair skill](../../../.devkit/skills/debugging-repair.md) and [bug-fix workflow](../../../.devkit/workflows/bug-fix.md).
2. Inspect the reported behavior, project instructions, repository state, and relevant tests/logs without exposing secrets.
3. Follow the controlled loop: reproduce, collect evidence, form and verify a hypothesis, make a minimal fix, test, regression-check, review the diff, report.
4. Keep retries bounded as specified by the canonical procedure. If evidence is insufficient or reproduction fails, stop and request the missing evidence rather than making random edits.
5. Report reproduction, evidence, changes, exact checks, failures, and unresolved possibilities.
