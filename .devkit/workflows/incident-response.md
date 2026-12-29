# Incident Response Workflow

## Purpose and trigger

Coordinate safe triage, mitigation, recovery, communication, and learning for an observed service or security incident.

## Preconditions

Incident owner/commander, affected service/environment, authorized diagnostic boundary, escalation channel, and evidence-handling policy are established as soon as practicable.

## Required context

Observed symptoms, impact, time window, service ownership, SLO/health signals, recent changes, runbooks, access boundaries, and privacy/security constraints.

## Required specialist roles

[Orchestrator](../agents/orchestrator.md) acts as coordination owner; [SRE / Operations Engineer](../agents/sre-operations-engineer.md), [Debugging Engineer](../agents/debugging-engineer.md), [Security Engineer](../agents/security-engineer.md) for suspected security events, and relevant service/data owners support.

## Required skills

[Maintenance/incident response](../skills/maintenance-incident-response.md), [Debugging and repair](../skills/debugging-repair.md), [Security threat modeling](../skills/security-threat-modeling.md) when relevant, and [Deployment](../skills/deployment.md) only for authorized change execution.

## Step-by-step execution

1. Declare incident lead, scope, current impact, and communication cadence; distinguish facts from hypotheses.
2. Preserve timeline and relevant evidence with sensitive values redacted.
3. Assess severity and blast radius using observed indicators and established policy.
4. Select low-risk diagnostics; parallelize read-only independent investigations only with a single integrator.
5. Propose mitigation with target, expected effect, rollback trigger, and owner.
6. Obtain explicit human approval for production-impacting or destructive mitigation unless an existing documented emergency authority explicitly covers it.
7. Apply only authorized action, then verify health/data integrity and communicate status.
8. Resolve or hand off, preserve evidence, and assign post-incident corrective actions.

One orchestrator/incident lead owns coordination. If subagents are unavailable, the incident lead executes sequentially; do not delay critical human escalation waiting for delegation. No agent may unilaterally fail over, delete data, disable security controls, or deploy.

Follow the shared [workflow orchestration contract](./README.md) for ownership and no-overwrite rules.

## Input and output artifacts

Input: incident report/telemetry and approved runbooks. Output: timeline, status updates, mitigation/recovery evidence, restricted security record if needed, and follow-up actions. Use [workflow-final-report.md](../templates/workflow-final-report.md), storing sensitive details only in approved restricted systems.

## Approval checkpoints

Follow documented emergency authority if one exists; otherwise obtain scoped human approval before production changes. Security incident notifications, customer communications, data access, and regulatory reporting require designated human owners.

## Quality gates

Apply `deployment.verification` after changes; require relevant security/migration/test checks before permanent remediation. During triage, prioritize safe evidence and authorization; do not mislabel skipped checks as passed.

## Validation commands

Use existing read-only monitoring/runbook commands first. Production commands, queries, failovers, restarts, or traffic changes require documented authorization and target validation.

## Failure and stop conditions

Escalate immediately for suspected compromise, data loss, safety/privacy impact, unclear blast radius, exposed credentials, or missing recovery authority. Stop any action whose effect/target is uncertain.

## Rollback or recovery

Use approved, service-owned runbooks and verify recovery indicators. Preserve state before remediation when safe. If mitigation worsens impact or triggers are met, follow the approved rollback; otherwise pause and escalate.

## Completion criteria

Impact is resolved or explicitly ongoing with owner; timeline/evidence are preserved; recovery is verified or limitations stated; communications and post-incident owners are assigned.

## Final report format

Use [workflow-final-report.md](../templates/workflow-final-report.md). Include incident ID, timeline, verified impact, hypotheses, approvals/actions, recovery evidence, open risks, and follow-ups.
