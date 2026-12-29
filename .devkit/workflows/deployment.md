# Deployment Workflow

## Purpose and trigger

Plan and perform an authorized deployment to a declared environment with verified artifact, safe migration handling, health checks, and recovery.

## Preconditions

Target environment, owner, artifact/revision, deployment window, available permissions, preflight evidence, and rollback/forward-fix plan are explicit.

## Required context

Project deployment profile/runbook, build/test/security evidence, environment configuration, secret references, migration state, service health indicators, and approver.

## Required specialist roles

[Orchestrator](../agents/orchestrator.md), [DevOps / Cloud Engineer](../agents/devops-cloud-engineer.md), [Release Engineer](../agents/release-engineer.md), [SRE / Operations Engineer](../agents/sre-operations-engineer.md), relevant [Database Architect](../agents/database-architect.md), and human environment owner.

## Required skills

[Deployment](../skills/deployment.md), [Production readiness](../skills/production-readiness.md), [CI/CD](../skills/ci-cd.md), [Security threat modeling](../skills/security-threat-modeling.md), and [Maintenance/incident response](../skills/maintenance-incident-response.md).

## Step-by-step execution

1. Confirm target and environment classification; never infer production from naming alone.
2. Verify artifact identity and required build/test/security results.
3. Validate environment configuration by key/reference and policy; never print secret values.
4. Review migration target, backup, compatibility, and rollback/forward-fix evidence.
5. Prepare change plan, blast radius, monitoring, and recovery triggers.
6. Deploy only to approved staging/non-production target; verify health and expected behavior.
7. For production, pause for explicit named human approval covering exact artifact, target, time/scope, and rollback.
8. If approved, execute only the scoped documented action and monitor live health.
9. Record outcome, deviations, rollback status, and operations handoff.

Parallel checks are allowed only when independent; deployment itself is serialized by one orchestrator and one operator. If subagents are unavailable, proceed sequentially. Never overwrite another deployment/operator's state.

Follow the shared [workflow orchestration contract](./README.md) for ownership and no-overwrite rules.

## Input and output artifacts

Input: approved deployment request, artifact, environment/runbook, and evidence. Output: deployment plan, migration/recovery record, staging/production verification, and evidence. Use existing operational paths; final report uses [workflow-final-report.md](../templates/workflow-final-report.md).

## Approval checkpoints

Production deployment is critical and requires named, explicit human approval before action. Destructive infrastructure/data changes and production migrations require separate scoped approval. Missing/expired approval means stop; no workflow or role can self-approve.

## Quality gates

Require applicable `build.relevant`, `test.relevant`, `security.dependency-and-source`, `migration.preflight`, `production-readiness` evidence, and `deployment.verification`. No failed/blocked required gate may be represented as passed.

## Validation commands

Use only project-confirmed build/test/security/migration/deployment and health-check commands from the profile/runbook. Validate configuration without exposing values. Do not fabricate command lines for a generic cloud/provider.

## Failure and stop conditions

Stop on wrong/ambiguous target, artifact mismatch, missing approval, secret exposure, failed gate, unknown migration state, unavailable rollback, unhealthy staging, or out-of-scope change.

## Rollback or recovery

Use only the pre-approved rollback or forward-fix plan with a named owner and observable trigger. Verify health after recovery and record data compatibility. If plan is absent or rollback unsafe, stop, preserve evidence, and escalate.

## Completion criteria

Artifact and target are identified; preflight passed; production action, if any, has approval; health checks and rollback state are recorded; service owner accepts handoff.

## Final report format

Use [workflow-final-report.md](../templates/workflow-final-report.md). Include artifact digest/reference, target, approvals, configuration checks without secrets, migration, health, evidence, and recovery state.
