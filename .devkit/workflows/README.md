# Reusable Engineering Workflows

## Contract and activation

These workflows orchestrate existing core rules, logical specialist roles, and reusable skills. A workflow is a procedure, not an executable guarantee or agent-specific feature. Select only the workflow and modules relevant to the task.

Each run has one [Orchestrator](../agents/orchestrator.md) owner. Parallel work is allowed only for demonstrably independent tasks with disjoint file ownership and one named integrator; otherwise execute sequentially. If independent subagents are unavailable, the orchestrator performs the work sequentially. Never silently overwrite another owner's changes. Follow the [execution engine](../core/execution-engine.md), [task management](../core/task-management.md), and [approval governance](../core/approval-governance.md).

## Stack and command resolution

Inspect project state and load the project profile before selecting commands or stack-specific steps. Use detected technologies as evidence, not mandates. Run only repository-declared commands within the approved scope. If a command or required capability is unknown, record it as blocked/unavailable and request owner direction; do not substitute a guessed command.

Conditional branches must be recorded as completed, blocked, or not applicable with a reason. Do not silently skip a stage or gate.

## Artifacts and templates

Create only artifacts needed to meet accepted scope or preserve a durable decision. Use existing project docs, naming, and templates first. Suggested paths below are repository-relative and conditional; a suggested path does not authorize overwriting existing files. Resolve conflicts through the owner.

All workflow final reports use [workflow-final-report.md](../templates/workflow-final-report.md). The report may link to requirements, specifications, ADRs, test evidence, security findings, deployment records, or incident records that are actually needed; do not generate empty documents.

## Catalog

| Workflow | Definition |
|---|---|
| New project | [new-project.md](./new-project.md) |
| Existing project | [existing-project.md](./existing-project.md) |
| New feature | [new-feature.md](./new-feature.md) |
| Bug fix | [bug-fix.md](./bug-fix.md) |
| Refactoring | [refactoring.md](./refactoring.md) |
| Architecture review | [architecture-review.md](./architecture-review.md) |
| Security audit | [security-audit.md](./security-audit.md) |
| Code review | [code-review.md](./code-review.md) |
| Testing | [testing.md](./testing.md) |
| Deployment | [deployment.md](./deployment.md) |
| Release | [release.md](./release.md) |
| Incident response | [incident-response.md](./incident-response.md) |
| Maintenance | [maintenance.md](./maintenance.md) |

## Shared completion rules

- Required gates must run and have evidence; `blocked`, `skipped`, or `waived` is not a pass.
- Human approval is attributable, scoped, and recorded. A role, successful command, or workflow cannot grant it.
- Production deployment, destructive changes, secret operations, and production migrations follow [approval-governance.md](../core/approval-governance.md).
- Report unresolved assumptions, excluded work, limitations, and next permitted action.
