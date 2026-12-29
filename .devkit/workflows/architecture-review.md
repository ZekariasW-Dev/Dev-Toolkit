# Architecture Review Workflow

## Purpose and trigger

Assess whether the current or proposed architecture fits verified requirements, quality attributes, operations, and security constraints.

## Preconditions

Review scope and decision owner are known. Review is advisory unless an authorized owner records a decision.

## Required context

Project profile, architecture evidence, requirements, ADRs, interfaces, data flows, deployment/operations constraints, and review questions.

## Required specialist roles

[Orchestrator](../agents/orchestrator.md), [Software Architect](../agents/software-architect.md), and relevant [Database Architect](../agents/database-architect.md), [API Architect](../agents/api-architect.md), [Security Engineer](../agents/security-engineer.md), [Performance Engineer](../agents/performance-engineer.md), or [SRE / Operations Engineer](../agents/sre-operations-engineer.md).

## Required skills

[Project discovery](../skills/project-discovery.md), [Architecture design](../skills/architecture-design.md), [ADR creation](../skills/adr-creation.md), and [Security threat modeling](../skills/security-threat-modeling.md) where applicable.

## Step-by-step execution

1. Inspect actual architecture, repository boundaries, dependencies, and ADRs.
2. Map relevant requirements/quality attributes to components and evidence.
3. Identify risks, coupling, failure modes, ownership gaps, and migration concerns.
4. Compare alternatives only against declared constraints; label inferred observations.
5. Produce prioritized findings and owner decisions; create/update ADR only when accepted.

Use one orchestrator. Read-only domain reviews may run in parallel only on independent boundaries; one integrator reconciles conflicts. Otherwise review sequentially, including when subagents are unavailable.

Follow the shared [workflow orchestration contract](./README.md) for ownership and no-overwrite rules.

## Input and output artifacts

Input: architecture/review question. Output: scoped findings and, if useful, a decision record at the repository's ADR location. Suggested report path: `docs/architecture/reviews/`. Use [workflow-final-report.md](../templates/workflow-final-report.md).

## Approval checkpoints

Architecture owner approves decisions and tradeoffs. Security/data/operations owners approve high-impact changes. The review itself does not authorize implementation, migration, or deployment.

## Quality gates

Apply `repository.validation` to referenced artifacts and `security.dependency-and-source` for in-scope security review. Other gates are selected by affected concern and reported individually.

## Validation commands

Use project-declared architecture checks, dependency reports, tests, or static analysis only. Do not claim runtime topology or capacity without evidence.

## Failure and stop conditions

Stop on missing decision authority, contradictory architecture evidence, unclear trust boundary, or request to approve a design beyond review scope.

## Rollback or recovery

Review is read-only unless artifact updates are authorized. Correct report inaccuracies by a traceable amendment; do not erase prior owner decisions.

## Completion criteria

Scope and evidence are stated; findings are actionable and prioritized; alternatives/uncertainty are separated; decisions have owner/status; no implementation is implied as approved.

## Final report format

Use [workflow-final-report.md](../templates/workflow-final-report.md). Include architecture areas reviewed, evidence sources, findings, decisions required, and excluded areas.
