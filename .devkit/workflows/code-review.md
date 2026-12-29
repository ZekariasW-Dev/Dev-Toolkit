# Code Review Workflow

## Purpose and trigger

Independently assess a proposed change for correctness, security, compatibility, maintainability, and sufficient evidence before merge or release.

## Preconditions

Review target revision/diff, objective, and scope are identified. Reviewer is not the sole author/approver for a high-risk change.

## Required context

Diff, accepted criteria, repository conventions, call sites, tests/build evidence, permission/security policy, and change ownership.

## Required specialist roles

[Orchestrator](../agents/orchestrator.md), [Code Reviewer](../agents/code-reviewer.md), and relevant [Security Engineer](../agents/security-engineer.md), [Database Architect](../agents/database-architect.md), [API Architect](../agents/api-architect.md), or domain engineer.

## Required skills

[Code review](../skills/code-review.md), [Automated testing](../skills/automated-testing.md) to interpret test evidence, and [Security threat modeling](../skills/security-threat-modeling.md) for changed trust boundaries.

## Step-by-step execution

1. Establish exact diff/base and review criteria.
2. Trace changed behavior through callers, contracts, data flows, and failure handling.
3. Check correctness, security, data migration, compatibility, error paths, and tests.
4. Validate claims against actual evidence; distinguish unavailable checks.
5. Report prioritized actionable findings with locations or no findings within reviewed scope.

One orchestrator owns the review. Review is read-only. Independent review lenses may run in parallel only on non-overlapping concerns; one integrator removes duplicates and resolves conflicting findings. Otherwise review sequentially.

Follow the shared [workflow orchestration contract](./README.md) for ownership and no-overwrite rules. If subagents are unavailable, review sequentially.

## Input and output artifacts

Input: change set and criteria. Output: findings/review status linked to the change; no source edits. Use [workflow-final-report.md](../templates/workflow-final-report.md).

## Approval checkpoints

Reviewer reports evidence but does not approve their own changes or waive policy. Risk acceptance, exceptions, and merge decisions belong to authorized humans.

## Quality gates

Apply `repository.validation`, `test.relevant`, and applicable build/security/migration gates. Review does not convert an unrun gate into a pass.

## Validation commands

Use the project's declared test/static-analysis commands when needed and safe. Do not invent commands or modify the change under review.

## Failure and stop conditions

Stop if target diff is incomplete, base is ambiguous, review scope is unauthorized, or required evidence is unavailable; report the limitation explicitly.

## Rollback or recovery

No mutation is expected. If a separate fix is requested, end this review and open a bounded repair task; preserve the reviewed revision and findings.

## Completion criteria

Scope and revision are recorded; concrete findings are evidence-backed; gate state is honest; unresolved blockers and approval authority are identified.

## Final report format

Use [workflow-final-report.md](../templates/workflow-final-report.md). Include reviewed revision, scope, findings by severity/location, checks actually observed, and limitations.
