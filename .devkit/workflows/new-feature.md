# New Feature Workflow

## Purpose and trigger

Deliver an accepted feature in small, verifiable increments while preserving existing behavior and security boundaries.

## Preconditions

Feature owner, objective, and permission scope are known. Any requirement that changes architecture, data, public contracts, or security has an identified reviewer.

## Required context

Requirements/acceptance, repository state, project profile, affected modules and owners, current behavior, dependencies, test commands, and relevant decisions.

## Required specialist roles

[Orchestrator](../agents/orchestrator.md), [Product Manager](../agents/product-manager.md) or [Business Analyst](../agents/business-analyst.md) as needed, relevant [Software Architect](../agents/software-architect.md), [AI Engineer](../agents/ai-engineer.md) when AI evidence is owner-confirmed, domain engineer(s), [Security Engineer](../agents/security-engineer.md), [QA Automation Engineer](../agents/qa-automation-engineer.md), and [Code Reviewer](../agents/code-reviewer.md).

## Required skills

[Requirements engineering](../skills/requirements-engineering.md), [Specification writing](../skills/specification-writing.md) when behavior/spec changes, [Project discovery](../skills/project-discovery.md), relevant architecture/API/database/UI/backend/frontend/mobile/AI skills, [AI RAG Engineering](../skills/ai-rag-engineering.md), [AI Agents and MCP](../skills/ai-agent-mcp.md), [AI Evaluation](../skills/ai-evaluation.md), or [AI Model Adaptation](../skills/ai-model-adaptation.md) only for owner-confirmed AI scope, [Automated testing](../skills/automated-testing.md), [Security threat modeling](../skills/security-threat-modeling.md), and [Code review](../skills/code-review.md), as applicable.

## Step-by-step execution

1. Clarify feature behavior, non-goals, acceptance cases, and unresolved assumptions.
2. Inspect affected modules, call sites, conventions, tests, dependency constraints, and existing behavior.
3. Update specification/ADR only when the change creates a durable requirement or design decision.
4. Plan small tasks with dependencies, file ownership, risk, verification, and one integration owner.
5. Implement the smallest increment; verify each increment before continuing.
6. Add tests for acceptance, edge/error states, and regression behavior.
7. Review changed trust boundaries, data exposure, dependencies, and authorization.
8. Integrate, inspect the final diff, run relevant gates, and report unverified areas.

One orchestrator owns the workflow. Parallelize only independent tasks with disjoint writes and one integrator. Otherwise execute sequentially; if subagents are unavailable, the orchestrator performs each task in order. Never silently overwrite changes from another task.

Follow the shared [workflow orchestration contract](./README.md) for ownership and no-overwrite rules.

## Input and output artifacts

Input: accepted feature request and project context. Output: code/tests and only relevant updated requirements/spec/ADR. Suggested docs path is `docs/features/<feature-id>.md` if the project has no convention. Use [workflow-final-report.md](../templates/workflow-final-report.md).

## Approval checkpoints

Product owner approves changed acceptance/scope; data/security/architecture owners approve applicable high-impact decisions. Production deployment is excluded and requires the deployment workflow and named approval.

## Quality gates

Apply `repository.validation`, `test.relevant`, applicable `build.relevant`, `lint.relevant`, and `security.dependency-and-source` from [quality-gates.yaml](../config/quality-gates.yaml). Add `migration.preflight` when data changes. Failed required gates block completion.
For confirmed AI scope, add applicable `ai.evaluation`, `ai.security-and-privacy`, `ai.latency-cost`, and `ai.fallback-observability` gates. AI dependency or provider hints alone do not activate these gates.

## Validation commands

Use confirmed project commands from profile/CI; run focused tests first, then affected broader checks. Never assume framework commands or add packages without review. Record exact commands and outcomes.

## Failure and stop conditions

Stop when requirements conflict, affected behavior cannot be established, dependency changes are unapproved, gate failures are unexplained, security risk is unresolved, or file ownership conflicts.

## Rollback or recovery

Keep increments reviewable and reversible. Revert only task-owned changes after approval; data/API changes need a separately validated rollback or forward-fix plan. Preserve unrelated worktree edits.

## Completion criteria

Acceptance cases are met; relevant tests and gates have evidence; security/regression review is recorded; no unresolved file conflicts; limitations and exclusions are reported.

## Final report format

Use [workflow-final-report.md](../templates/workflow-final-report.md). Summarize requirement traceability, changed artifacts, tests, security/data impacts, approvals, and deferred scope.
