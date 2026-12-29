# Refactoring Workflow

## Purpose and trigger

Improve internal structure without changing externally observable behavior, unless separately accepted as a behavior change.

## Preconditions

Refactoring scope, behavior baseline, owner, and available verification are declared. Risky migrations are separately approved.

## Required context

Affected modules, callers, public contracts, tests, runtime constraints, code ownership, and current behavior evidence.

## Required specialist roles

[Orchestrator](../agents/orchestrator.md), [Software Architect](../agents/software-architect.md) for boundary changes, relevant engineers, [QA Automation Engineer](../agents/qa-automation-engineer.md), and [Code Reviewer](../agents/code-reviewer.md).

## Required skills

[Project discovery](../skills/project-discovery.md), [Automated testing](../skills/automated-testing.md), [Code review](../skills/code-review.md), and [Performance optimization](../skills/performance-optimization.md) only if performance is a stated goal.

## Step-by-step execution

1. Record scope and current observable behavior.
2. Inspect callers, interfaces, invariants, tests, and repository conventions.
3. Establish or add characterization tests for critical behavior.
4. Plan small transformations with no overlapping file ownership.
5. Refactor one increment at a time; run focused checks after each.
6. Compare public behavior and inspect final diff/dependency changes.
7. Report any behavior change separately; do not hide it as refactoring.

One orchestrator owns the change and one integrator handles any independent parallel tasks. If task independence is uncertain or subagents unavailable, work sequentially.

Follow the shared [workflow orchestration contract](./README.md) for ownership and no-overwrite rules.

## Input and output artifacts

Input: accepted structural objective and baseline. Output: refactored code/tests; ADR/docs only if architecture changes warrant durable documentation. Use [workflow-final-report.md](../templates/workflow-final-report.md).

## Approval checkpoints

Get owner approval for public API changes, schema migrations, dependency replacement, broad module movement, or any observable behavior change. Production changes are excluded.

## Quality gates

Apply `test.relevant`, `repository.validation`, and relevant build/lint gates. Add security/performance gates only where the changed behavior warrants them.

## Validation commands

Use project-declared tests/build/lint. Compare baseline and post-change checks; do not substitute a benchmark or compile result for behavior tests.

## Failure and stop conditions

Stop if behavior cannot be characterized, tests expose existing failures that block comparison, dependencies change unexpectedly, or a proposed step changes semantics.

## Rollback or recovery

Use small commits/patch units or reviewable diffs; revert only task-owned transformations when verification fails. Preserve concurrent edits. Migration rollback requires an approved data plan.

## Completion criteria

Behavior remains equivalent for agreed scope; focused regression tests and gates pass; structural goal is evidenced; unintended API/data/dependency changes are absent or approved.

## Final report format

Use [workflow-final-report.md](../templates/workflow-final-report.md). State behavior-preservation evidence, structural changes, tests, deviations, and remaining risks.
