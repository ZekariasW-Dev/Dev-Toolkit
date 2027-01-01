# Testing Workflow

## Purpose and trigger

Plan and execute proportionate verification for accepted behavior, regression risk, or quality-gate requirements.

## Preconditions

Expected behavior, test scope, safe target, and project test commands are identified or marked unknown. Tests that mutate data use disposable/approved targets.

## Required context

Acceptance criteria, project profile, test layout, fixture strategy, prior failures, data policy, and environment capabilities.

## Required specialist roles

[Orchestrator](../agents/orchestrator.md), [QA Automation Engineer](../agents/qa-automation-engineer.md), relevant implementation owner, and [Security Engineer](../agents/security-engineer.md) when tests affect trust boundaries.

## Required skills

[Automated testing](../skills/automated-testing.md), [Project discovery](../skills/project-discovery.md), and [Debugging and repair](../skills/debugging-repair.md) only to investigate observed failures.

## Step-by-step execution

1. Map acceptance and risks to positive, negative, boundary, and regression cases.
2. Inspect existing test layers, commands, fixtures, CI configuration, and known failures.
3. Select the smallest reliable test level and synthetic/disposable data.
4. Add or adjust focused tests without weakening unrelated assertions.
5. Run targeted tests; expand to relevant suite only when impact requires.
6. Record results, exit status, failures, skipped checks, and coverage limits.

One orchestrator owns the test workflow. Parallelize only isolated tests with independent fixtures and outputs; one integrator combines results. Otherwise run sequentially; if subagents are unavailable, the orchestrator executes tests directly.

Follow the shared [workflow orchestration contract](./README.md) for ownership and no-overwrite rules.

## Input and output artifacts

Input: acceptance criteria and changed behavior. Output: test plan/cases, fixtures, and evidence. Suggested durable test plan `docs/testing/<scope>.md` only if ongoing value exists. Use [workflow-final-report.md](../templates/workflow-final-report.md).

## Approval checkpoints

Obtain approval before accessing production data, running destructive/integration tests against shared services, or incurring external costs.

## Quality gates

Apply `test.relevant` and `repository.validation`; include `build.relevant`, `lint.relevant`, and `security.dependency-and-source` when configured and applicable. Skips/blocks are not passes.
For owner-confirmed AI scope, add applicable `ai.evaluation`, `ai.security-and-privacy`, `ai.latency-cost`, and `ai.fallback-observability` gates. Detection hints alone are not owner confirmation.

## Validation commands

Use only project-declared test/build/lint commands from the profile or CI. If commands are absent, ask or report blocked; do not assume common framework commands.

## Failure and stop conditions

Stop on unsafe target, credential leakage, non-disposable destructive fixture, unexplained nondeterminism, or request to suppress a meaningful failure.

## Rollback or recovery

Delete/reset only disposable test state under approved scope. Restore test fixtures using their documented lifecycle; never clean broadly or mutate shared/production data.

## Completion criteria

Acceptance-to-test trace exists; executed checks and results are recorded; test data is safe; failures/skips/limits are explicit; no assertions were weakened to force green.

## Final report format

Use [workflow-final-report.md](../templates/workflow-final-report.md). Include case mapping, commands, exit results, environment, failures, skips, and untested behavior.
