---
name: fix-bug
description: Investigate and repair a reproducible defect using the bounded V10 evidence-based repair loop.
argument-hint: '[bug report or reproduction]'
agent: agent
---

**Local harness only.** In Copilot Agent Mode, use the Debugging skill entrypoint and follow `.devkit/workflows/bug-fix.md`.

Read the canonical `.devkit/skills/debugging-repair.md` and the bug-fix workflow. Follow: reproduce, collect evidence, form a hypothesis, verify it, make a minimal fix, test, regression-check, review the diff, report. Use bounded retries as defined by the workflow. Do not make random changes when evidence is insufficient; stop and state what evidence is missing. Never expose secret values. Report exact commands and outcomes.
