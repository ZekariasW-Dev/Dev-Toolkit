# Security Audit Workflow

## Purpose and trigger

Perform an authorized, defensive review of a defined repository/system scope and deliver evidence-backed security findings and remediation priorities.

## Preconditions

Written or task-scoped authorization, target boundary, allowed methods, data-handling rules, and escalation contact are established before testing.

## Required context

System boundary, assets/data classification, architecture, dependencies, policies, prior findings, and permitted validation methods.

## Required specialist roles

[Orchestrator](../agents/orchestrator.md), [Security Engineer](../agents/security-engineer.md), relevant [Software Architect](../agents/software-architect.md), [Backend Engineer](../agents/backend-engineer.md), [Database Architect](../agents/database-architect.md), and [Code Reviewer](../agents/code-reviewer.md).

## Required skills

[Security threat modeling](../skills/security-threat-modeling.md), [Project discovery](../skills/project-discovery.md), [Code review](../skills/code-review.md), and [Authentication/authorization](../skills/authentication-authorization.md) when in scope.

## Step-by-step execution

1. Confirm authorization, scope, exclusions, and safe evidence handling.
2. Inspect architecture, trust boundaries, permissions, dependencies, secrets handling, and relevant source/config.
3. Use approved static/configuration checks and safe test evidence; do not exceed authorized scope.
4. Validate suspected findings with non-destructive evidence; label unverified hypotheses.
5. Prioritize findings by impact and evidence; assign remediation owner and retest criteria.
6. Escalate critical exposure immediately without reproducing secret values.

One orchestrator owns the audit. Parallelize only independent read-only areas with disjoint scope; one integrator deduplicates findings. Otherwise proceed sequentially.

Follow the shared [workflow orchestration contract](./README.md) for ownership and no-overwrite rules. If subagents are unavailable, perform the audit sequentially.

## Input and output artifacts

Input: scope and authorization. Output: restricted findings/threat model, evidence references, remediation plan, and retest status. Store in the project-approved security location only. Use [workflow-final-report.md](../templates/workflow-final-report.md) without embedding secrets.

## Approval checkpoints

Security owner approves methods beyond static/read-only review and any exception. Explicit human authorization is required for external testing, sensitive-data access, or changes. A security finding is never silently waived.

## Quality gates

Apply `security.dependency-and-source` plus `repository.validation`; selected tests must be authorized and non-destructive. Unresolved blocking findings block affected release per owner policy.

## Validation commands

Use repository-declared static/security checks and safe fixtures. Do not run exploit payloads, broad scans, credential tests, or production probes unless explicitly authorized and bounded.

## Failure and stop conditions

Stop on unclear authorization, scope escape, possible active compromise, exposed credentials, sensitive data encountered, or unsafe test impact. Escalate through the security owner.

## Rollback or recovery

Review is read-only unless changes are separately approved. For authorized remediation, use the responsible change workflow and validate rollback. If evidence contains secrets, restrict access and follow approved incident/rotation procedures without repeating the value.

## Completion criteria

Scope/methods are documented; findings include evidence, severity, owner, action, and status; unverified claims are labeled; critical issues are escalated; exclusions are explicit.

## Final report format

Use [workflow-final-report.md](../templates/workflow-final-report.md). Keep sensitive finding details in the approved restricted record and reference it rather than copying secrets.
