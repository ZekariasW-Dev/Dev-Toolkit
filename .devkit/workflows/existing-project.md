# Existing Project Workflow

## Purpose and trigger

Establish an evidence-based baseline for an existing repository and produce an analysis report before implementation. Trigger when onboarding to a project, beginning material work in an unfamiliar codebase, or when architecture/risk documentation is stale.

## Preconditions

- Repository root and read/write boundary are identified.
- Initial discovery is read-only; any write or command execution is separately authorized.
- Existing local edits and branches are preserved.

## Required context

Repository state, scope, owner, project profile/memory, requested outcome, access constraints, and available documentation.

## Required specialist roles

[Orchestrator](../agents/orchestrator.md), [Business Analyst](../agents/business-analyst.md), [Software Architect](../agents/software-architect.md), and relevant domain specialists such as [Security Engineer](../agents/security-engineer.md), [QA Automation Engineer](../agents/qa-automation-engineer.md), or [SRE / Operations Engineer](../agents/sre-operations-engineer.md).

## Required skills

[Project discovery](../skills/project-discovery.md), [Requirements engineering](../skills/requirements-engineering.md) when scope is unclear, [Architecture design](../skills/architecture-design.md), [Security threat modeling](../skills/security-threat-modeling.md) when trust boundaries are in scope, and [Automated testing](../skills/automated-testing.md) only after commands are confirmed.

## Step-by-step execution

1. Inspect worktree, branches, tracked structure, and repository instructions before changes.
2. Detect actual languages, frameworks, package managers, databases, architecture, tests, build, CI, and deployment evidence; mark source/confidence.
3. Identify existing conventions, module boundaries, data flows, test patterns, and operational practices.
4. Inventory documentation gaps, dependency health, security/quality risks, and conflicting or stale decisions.
5. Identify relevant commands from project files; do not run scripts with side effects without approval.
6. Produce the analysis report with findings, evidence, uncertainty, exclusions, and recommended next tasks.
7. Stop for owner review; implementation begins only under a separately accepted task.

One orchestrator owns analysis. Parallel inspection is permitted only for disjoint, read-only scopes with one integrator; otherwise inspect sequentially. Do not edit files owned by another task.

Follow the shared [workflow orchestration contract](./README.md) for ownership and no-overwrite rules. If subagents are unavailable, inspect sequentially.

## Input and output artifacts

Input: repository and requested scope. Output: confirmed/projected profile updates and one analysis report, suggested at `docs/analysis/project-baseline.md` only if no established location exists and owner permits writing. Use [workflow-final-report.md](../templates/workflow-final-report.md). Do not create empty architecture or security documents to fill gaps.

## Approval checkpoints

Obtain approval before running side-effecting commands, updating project memory with inferred facts, changing files, or accessing external/production systems.

## Quality gates

Use `repository.validation` for reference/ownership checks if applicable. Discovery alone does not pass build, test, or security gates. Report gates not run as `blocked`, `skipped`, or `not applicable` with reason.

## Validation commands

Start with read-only repository inspection. Select build/test/lint commands only from repository scripts, CI configuration, or confirmed project profile. Do not execute deploy or migration commands during baseline discovery.

## Failure and stop conditions

Stop on ambiguous repository boundary, untrusted script execution risk, conflicting authoritative configuration, secret exposure, or insufficient evidence to identify a technology. Do not proceed to implementation before the analysis report is reviewed.

## Rollback or recovery

No mutation is expected. If an approved report/profile edit was made incorrectly, restore only the specific change using normal reviewable version-control edits; preserve unrelated user changes.

## Completion criteria

Analysis report exists or its non-creation is documented; technologies and conventions cite evidence; risks and missing docs are listed; no implementation changes occurred; next tasks await owner acceptance.

## Final report format

Use [workflow-final-report.md](../templates/workflow-final-report.md). Include repository revision/state, detected and unknown facts, command execution boundaries, risk findings, and explicit “analysis only” status.
