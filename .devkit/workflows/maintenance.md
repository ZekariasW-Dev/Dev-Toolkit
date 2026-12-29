# Maintenance Workflow

## Purpose and trigger

Perform controlled routine maintenance—such as dependency updates, supported-runtime changes, documentation upkeep, or operational cleanup—without introducing avoidable regressions.

## Preconditions

Maintenance objective, owner, support policy, affected components, current revision, and safe validation environment are known.

## Required context

Project profile, dependency/runtime support constraints, changelog, vulnerabilities/advisories if applicable, CI/test/build evidence, rollout and rollback constraints.

## Required specialist roles

[Orchestrator](../agents/orchestrator.md), [Software Architect](../agents/software-architect.md) for compatibility changes, relevant engineer, [Security Engineer](../agents/security-engineer.md) for security updates, [QA Automation Engineer](../agents/qa-automation-engineer.md), and [Release Engineer](../agents/release-engineer.md) when release is involved.

## Required skills

[Project discovery](../skills/project-discovery.md), [Automated testing](../skills/automated-testing.md), [Code review](../skills/code-review.md), [Security threat modeling](../skills/security-threat-modeling.md) for security updates, and [Maintenance/incident response](../skills/maintenance-incident-response.md).

## Step-by-step execution

1. Classify maintenance type, urgency, support window, and accepted scope.
2. Inspect current versions, lock/config state, callers, compatibility notes, and existing failures.
3. Assess change and supply-chain risk; plan the smallest reviewable update.
4. Apply changes in isolated increments with one owner per file set.
5. Run relevant project tests/build/security checks; compare compatibility and behavior.
6. Update documentation/release notes only when behavior, support, or operations change.
7. Review final diff and schedule deployment/release separately if required.

One orchestrator owns the maintenance workflow. Parallelize only independent read-only assessment or disjoint module updates; designate one integrator. Otherwise work sequentially and use sequential fallback where agents are unavailable.

Follow the shared [workflow orchestration contract](./README.md) for ownership and no-overwrite rules.

## Input and output artifacts

Input: maintenance request/advisory and project evidence. Output: focused changes, compatibility/test evidence, and release or follow-up notes if relevant. Use established paths; final report uses [workflow-final-report.md](../templates/workflow-final-report.md).

## Approval checkpoints

Review dependency, runtime, license, permission, and external-service changes with the project owner. Production rollout, destructive cleanup, migration, and publication require separate human approval.

## Quality gates

Apply `repository.validation`, `test.relevant`, relevant build/lint, and `security.dependency-and-source`; migrations and deployment add their corresponding gates. Failed checks remain blockers.

## Validation commands

Resolve commands from confirmed project scripts/CI. Do not run automatic broad upgrades or cleanup commands; validate each selected change with project-supported checks.

## Failure and stop conditions

Stop on unsupported runtime/dependency compatibility, unexpected transitive changes, unclear advisory authenticity, failed required gate, sensitive data exposure, or scope expansion.

## Rollback or recovery

Retain previous lock/config/artifact state through reviewable version control. Revert only task-owned changes if tests fail; preserve concurrent edits. For data/production maintenance use separately approved recovery plans.

## Completion criteria

Maintenance objective is met; compatibility impact and evidence are recorded; tests/gates pass or are honestly blocked; release/deploy decisions remain with authorized owners.

## Final report format

Use [workflow-final-report.md](../templates/workflow-final-report.md). Include maintenance rationale, changed versions/files, compatibility checks, failures/limitations, approvals, and follow-up.
