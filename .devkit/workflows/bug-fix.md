# Bug Fix Workflow

## Purpose and trigger

Repair a verified defect using a bounded evidence-based loop, preventing speculative edits and regression.

## Preconditions

Expected behavior, observed failure, scope, and safe reproduction boundary are known or the missing information is explicitly reported.

## Required context

Issue/reproduction, affected revision/environment, recent changes, logs with sensitive data removed, repository conventions, and test commands.

## Required specialist roles

[Orchestrator](../agents/orchestrator.md), [Debugging Engineer](../agents/debugging-engineer.md), relevant implementation owner, [QA Automation Engineer](../agents/qa-automation-engineer.md), and [Code Reviewer](../agents/code-reviewer.md). Add [Security Engineer](../agents/security-engineer.md) for security-impacting defects.

## Required skills

[Debugging and repair](../skills/debugging-repair.md), [Automated testing](../skills/automated-testing.md), [Project discovery](../skills/project-discovery.md) if unfamiliar, and [Code review](../skills/code-review.md).

## Step-by-step execution

1. **Reproduce:** establish expected vs observed behavior and preserve baseline.
2. **Collect Evidence:** capture safe, redacted logs, failing tests, and relevant code path.
3. **Form Hypothesis:** identify a cause and confidence; maintain alternatives.
4. **Verify:** test the hypothesis with the smallest safe check. Allow at most **3 hypothesis/evidence rounds**; do not edit code to guess.
5. **Minimal Fix:** change only the evidence-supported cause.
6. **Tests:** add/update a regression test that fails before and passes after when feasible.
7. **Regression Check:** run focused and affected surrounding checks.
8. **Diff Review:** inspect scope, side effects, and security/data changes.
9. **Report:** state root-cause evidence and any uncertainty.

If the defect is not reproduced after three rounds, stop and report blocked with evidence needed. Never make random code changes. Run sequentially unless investigation tasks are independent and read-only; one orchestrator integrates results.

Follow the shared [workflow orchestration contract](./README.md) for ownership and no-overwrite rules. If subagents are unavailable, the orchestrator performs the loop sequentially.

## Input and output artifacts

Input: defect report and reproduction evidence. Output: minimal fix, regression test, and issue-linked evidence; update docs only if behavior/contracts change. Use [workflow-final-report.md](../templates/workflow-final-report.md).

## Approval checkpoints

Approval is required for production diagnostics, sensitive data access, destructive repair, data migrations, or scope expansion. Follow [approval governance](../core/approval-governance.md).

## Quality gates

Apply `test.relevant`, `repository.validation`, and relevant build/lint/security gates. Do not mark the defect fixed if reproduction remains unexplained or required tests are blocked.

## Validation commands

Resolve test/build commands from project config/CI. Run the smallest failing test or safe reproduction first; no guessed shell commands, production queries, or unapproved data writes.

## Failure and stop conditions

Stop after the bounded retry limit; on unsafe reproduction, secret exposure, inconsistent evidence, production-only behavior requiring unauthorized access, or unrelated regression.

## Rollback or recovery

Keep the patch isolated. If it worsens behavior, revert only the task-owned patch or use approved forward-fix; preserve evidence and unrelated edits. Data repair requires a separately approved backup/restore plan.

## Completion criteria

Cause is supported by evidence; fix is minimal; regression check passes or limitations are explicit; diff is reviewed; no unapproved side effects remain.

## Final report format

Use [workflow-final-report.md](../templates/workflow-final-report.md). Include each loop count, reproduction, hypothesis/evidence, tests, root cause confidence, and remaining uncertainty.
