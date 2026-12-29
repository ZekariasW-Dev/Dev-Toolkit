# Task Management

## Purpose

Task management provides a stack-neutral decomposition and progress contract.

## Task schema

```yaml
task:
  id: "unique.task.id"
  title: "Short action-oriented title"
  objective: "Observable desired outcome"
  inputs: []
  outputs: []
  dependencies: []
  owner: "human|role|adapter"
  status: pending
  risk: low
  approval: not_required
  completion_criteria: []
  evidence: []
```

Allowed statuses:

- `pending`
- `ready`
- `running`
- `blocked`
- `failed`
- `completed`
- `cancelled`

Allowed owners are role or system names, but never an implicit approval authority. Human approval remains explicit.

## Decomposition

Split work when it produces independent, verifiable outcomes or has a meaningful dependency boundary. Do not create separate tasks for routine operations that belong to one coherent change.

Each task must contain:

- one clear objective;
- explicit inputs and outputs;
- dependencies;
- owner and responsibility;
- risk and approval requirement;
- completion criteria;
- evidence requirements;
- rollback or stop behavior when relevant.

## Dependencies

- A dependency can be another task, a repository fact, an external approval, or a required tool.
- Circular dependencies are invalid and must be reported.
- A missing dependency makes the dependent task `blocked`, not `ready`.
- Parallel tasks must declare shared files or mutable resources so integration conflicts can be prevented.

## Ownership

The owner is responsible for execution and accurate reporting, not for self-approval. Separate owners may review:

- implementation;
- security;
- data and migration impact;
- production deployment;
- acceptance of an exception.

If no human owner is declared for an approval-required task, stop.

## Completion criteria

A task is `completed` only when all criteria are independently verifiable:

- expected outputs exist or a documented non-output is approved;
- applicable quality gates ran;
- evidence is recorded;
- integration conflicts are resolved;
- unresolved limitations are reported;
- required approvals are recorded.

“No errors observed” is not completion evidence. `completed` is not an inferred state.

## Progress reporting

A progress update must include:

```yaml
progress:
  task_id: "unique.task.id"
  status: running
  completed: []
  in_progress: []
  blocked: []
  evidence: []
  next_action: "Concrete next step"
```

Honest reporting uses `blocked` or `failed` for unavailable checks. Do not roll failed evidence into a partial success.

## Failure and stop conditions

Stop a task or dependent tasks when:

- acceptance criteria change without owner approval;
- required evidence cannot be produced;
- dependencies are cyclic or contradictory;
- a task would exceed its permission or approval boundary;
- integration reveals an unresolved conflicting instruction or repository state.
