# New Project Workflow

## Purpose and trigger

Establish a new software project from an approved idea through monitored production operation. Trigger when the project does not yet have an established implementation or needs a formally approved greenfield start.

## Preconditions

- Human product owner and decision authority are identified.
- Problem/idea is in scope; constraints and access boundary are stated.
- No production deployment or external resource creation is authorized by starting this workflow.

## Required context

Idea/source, users, business constraints, regulatory/privacy considerations, budget/cost boundaries, intended operating environment, and reusable repository standards. Record unknowns; do not assume project stack.

## Required specialist roles

[Orchestrator](../agents/orchestrator.md), [Product Manager](../agents/product-manager.md), [Business Analyst](../agents/business-analyst.md), [Software Architect](../agents/software-architect.md), [Database Architect](../agents/database-architect.md), [API Architect](../agents/api-architect.md), [UI/UX Designer](../agents/ui-ux-designer.md), [Security Engineer](../agents/security-engineer.md), [QA Automation Engineer](../agents/qa-automation-engineer.md), [DevOps / Cloud Engineer](../agents/devops-cloud-engineer.md), [Release Engineer](../agents/release-engineer.md), and [Site Reliability / Operations Engineer](../agents/sre-operations-engineer.md), only for relevant scope.

## Required skills

[Project discovery](../skills/project-discovery.md), [Requirements engineering](../skills/requirements-engineering.md), [Specification writing](../skills/specification-writing.md), [Architecture design](../skills/architecture-design.md), [ADR creation](../skills/adr-creation.md), [Database modeling](../skills/database-modeling.md), [API design](../skills/api-design.md), [UI/UX implementation](../skills/ui-ux-implementation.md), [Security threat modeling](../skills/security-threat-modeling.md), [Automated testing](../skills/automated-testing.md), [Production readiness](../skills/production-readiness.md), [Deployment](../skills/deployment.md), and [Maintenance/incident response](../skills/maintenance-incident-response.md), as applicable.

## Step-by-step execution

Execute the following ordered lifecycle. A stage may be marked not applicable only with owner-approved rationale; unresolved prerequisites block dependent stages.

1. **Idea:** record origin, problem hypothesis, constraints, and decision owner.
2. **Discovery:** investigate users, current workflows, and evidence; label assumptions.
3. **Business Requirements:** define outcomes, stakeholders, rules, scope, and measures.
4. **PRD:** document accepted product goals, non-goals, user journeys, and success criteria.
5. **Clarification:** resolve conflicts and unknowns with the owner; do not invent facts.
6. **Specification:** define observable behavior, edge cases, interfaces, and acceptance.
7. **Domain Model:** identify entities, states, invariants, and ownership.
8. **Architecture:** compare viable boundaries and qualities against evidenced constraints.
9. **ADRs:** record consequential approved decisions, alternatives, and consequences.
10. **Database Design:** select a datastore only from approved requirements; model migrations and recovery.
11. **API Design:** define contracts, authorization, errors, compatibility, and consumer tests.
12. **UI/UX:** define flows, states, accessibility, and responsive behavior when applicable.
13. **Threat Model:** map assets, trust boundaries, abuse cases, and prioritized controls.
14. **Task Breakdown:** create owned tasks, dependencies, file ownership, gates, and integration plan.
15. **Implementation:** implement small verified increments using detected stack and conventions.
16. **Testing:** run relevant project-declared checks and record evidence.
17. **Security Review:** review changed trust boundaries, dependencies, permissions, and residual risks.
18. **Performance Review:** measure against accepted workload/targets; do not invent thresholds.
19. **Deployment Planning:** identify target, artifact, migration, access, monitoring, and recovery plan.
20. **Staging:** deploy to approved non-production target only; verify readiness and health.
21. **Human-approved Production Release:** require explicit, named, scoped production approval before any production action. If approval is absent, stop before deployment.
22. **Monitoring:** verify service health and agreed indicators; record owner and follow-up window.

One orchestrator owns the lifecycle. Parallelize only independent tasks with disjoint paths and one integrator. Otherwise work sequentially, including when subagents are unavailable. Do not silently overwrite another owner's work.

Follow the shared [workflow orchestration contract](./README.md) for ownership and no-overwrite rules.

## Input and output artifacts

Inputs: idea and source evidence, stakeholder decisions, project profile, policy, and environment constraints.

Outputs only as relevant: project brief/PRD, requirements and specification, domain/architecture records, ADRs, data/API/UI designs, threat model, task plan, code/tests, deployment/recovery plan, release record, and monitoring handoff. Prefer established project paths; suggested default is `docs/product/`, `docs/architecture/`, `docs/security/`, and project-native source/test paths. Use [workflow-final-report.md](../templates/workflow-final-report.md).

## Approval checkpoints

- Product owner approves scope, PRD, and acceptance before architecture/implementation.
- Data owner approves data classification and migration plan where data is persisted.
- Security owner reviews unresolved high/critical risk.
- Staging-to-production release requires explicit named human approval under [approval governance](../core/approval-governance.md).
- No approval may be inferred from a workflow stage, role, or passing check.

## Quality gates

Use applicable IDs from [quality-gates.yaml](../config/quality-gates.yaml): `repository.validation`, `test.relevant`, `build.relevant`, `security.dependency-and-source`, `migration.preflight`, and `deployment.verification`. Required gates need evidence; unavailable commands are blocked, not passed.

## Validation commands

Resolve build/test/lint/security/deploy commands from the confirmed project profile and environment runbooks. At new-project bootstrap, do not invent commands or install a framework to satisfy this workflow. Record exact command, target, exit result, and evidence; production commands remain gated by approval.

## Failure and stop conditions

Stop for unresolved product scope, missing decision owner, contradictory requirements, unknown data/target, unsafe security finding, failed required gate, conflicting task edits, or absent production approval. Mark dependent stages blocked and report the next permitted action.

## Rollback or recovery

Before staging or production, document artifact identity, migration reversibility/forward-fix, backup/restore owner, rollback trigger, and verification. If deployment health fails, use only the pre-approved recovery procedure; otherwise stop and escalate. Preserve evidence and do not claim recovery before health verification.

## Completion criteria

Lifecycle stages are completed or explicitly owner-approved not applicable; deliverables are linked; implementation and required gates have evidence; production release has named approval and verification, or is explicitly blocked before production; operations owner accepts monitoring handoff.

## Final report format

Use [workflow-final-report.md](../templates/workflow-final-report.md). Include stage status in the declared order, approvals, generated artifacts, exclusions, evidence, residual risks, and production/monitoring status.
