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

This contract is implemented by the reusable procedures in [the workflow catalog](../workflows/README.md). These files define execution guidance, not an executable guarantee or a claim that a host supports orchestration features.

## Sequential execution

Execute one step after all of its dependencies complete successfully. A step is blocked if:

- any dependency has `blocked`, `failed`, or `cancelled` status;
- a required input is missing or contradicts higher-precedence context;
- approval or permission is unavailable;
- a required gate cannot be run honestly.

The workflow must stop rather than treating a skipped step as passed.

## Parallel execution

Every active task has exactly one orchestrator accountable for scope, dependency state, approvals, integration, and final reporting. Specialists may produce scoped outputs; they do not become independent owners of the overall task.

Logical specialist roles do not imply that the host platform supports independent subagents. If delegated execution is unavailable, the orchestrator performs the work sequentially and preserves the same task boundaries and handoff records.

Parallel work is allowed only when the tasks:

- do not require conflicting writes;
- do not share uncommitted mutable state;
- have independent verification;
- declare one integrator and an explicit merge/handoff owner;
- declare disjoint file ownership or a serialized edit window;
- remain within the active approval and permission scope.

Before parallel work, record the task IDs, owner, expected output, owned paths, dependency edges, and integration point. The integrator owns final conflict resolution and integrated verification; producers must not edit another task's owned paths without coordination.

If work cannot be proven independent, execute it sequentially. If a parallel task fails, block its dependents and report the failure; unrelated work may continue only when it remains safe and within scope.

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
