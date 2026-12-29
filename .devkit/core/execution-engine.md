# Universal Execution Engine

## Purpose

The execution engine defines project lifecycle orchestration in a platform-neutral form. It does not execute commands itself and does not prescribe a programming stack.

## Lifecycle

1. **Detect:** load project facts through `project-detection.md`.
2. **Load context:** apply precedence rules from `context-management.md`.
3. **Authorize:** classify work and approvals using `approval-governance.md`.
4. **Plan:** decompose tasks and dependencies using `task-management.md`.
5. **Execute:** run sequential or approved parallel work.
6. **Verify:** execute quality gates from `quality-gates.yaml`.
7. **Record:** store test, build, security, and deployment evidence using `evidence-management.md`.
8. **Handoff:** report completed work, failures, and unresolved decisions.

## Workflow contract

A workflow is an ordered set of steps with machine-readable and human-readable fields:

```yaml
workflow:
  id: example.feature.delivery
  version: "1.0"
  lifecycle: implementation
  inputs: [requirement, project_context]
  steps:
    - id: analyze
      depends_on: []
      risk: low
      quality_gates: []
      requires_approval: false
    - id: implement
      depends_on: [analyze]
      risk: medium
      quality_gates: [repository.validation]
      requires_approval: false
  outputs: [code_changes, evidence]
  stop_on: [failed_gate, missing_approval, conflicting_context]
```

Workflow files and instances are not placeholders: every example must be replaced or composed by a real workflow in later phases. This document defines the contract only.

## Sequential execution

Execute one step after all of its dependencies complete successfully. A step is blocked if:

- any dependency has `blocked`, `failed`, or `cancelled` status;
- a required input is missing or contradicts higher-precedence context;
- approval or permission is unavailable;
- a required gate cannot be run honestly.

The workflow must stop rather than treating a skipped step as passed.

## Parallel execution

Parallel work is allowed only when the tasks:

- do not require conflicting writes;
- do not share uncommitted mutable state;
- have independent verification;
- declare their merge/handoff owner;
- remain within the active approval and permission scope.

Before parallel work, record the task IDs, owner, expected output, and integration point. If a parallel task fails, stop dependent integration and report the failure; unrelated independent tasks may continue only when doing so will not create additional risk.

## Integration

- Integrate only after producers complete or reach an explicit partial-result state.
- Detect overlaps, conflicting instructions, and overlapping output paths.
- Re-run affected verification after integration.
- Preserve the evidence from independent tasks plus the integration evidence.
- Do not combine task successes into a false end-to-end success.

## Verification

Verification is selected from the project profile and `quality-gates.yaml`, not assumed from a stack. A gate can return:

- `pass`: required evidence and exit criteria were satisfied;
- `fail`: the check ran and did not satisfy its exit criteria;
- `blocked`: the check could not run because of missing input, permission, tool, or dependency;
- `skipped`: explicitly outside scope or unsupported; this does not count as passing;
- `waived`: approved exception with an owner, reason, expiry, and recorded evidence.

No gate may infer success from log text that does not match its declared exit check.

## Failure and stop conditions

Stop the workflow when:

- required approval is denied or absent;
- a security or policy boundary is violated;
- repository state is conflicting or unsafe to modify;
- an integrity, migration, secret, or rollback check is unresolved;
- evidence is fabricated, unavailable, or inconsistent;
- a required integration check fails.

The result must identify the failed step, available evidence, rollback state if relevant, and the next permitted action.
