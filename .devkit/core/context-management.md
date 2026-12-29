# Context Management

## Purpose

Context management defines how project facts, instructions, memory, and handoffs are loaded without conflicting or leaking information.

## Precedence

When instructions conflict, apply this precedence from highest to lowest:

1. explicit human approval and repository-required policy;
2. current task requirements;
3. project-owned configuration and memory decisions;
4. canonical core policy;
5. detected project facts;
6. optional adapter guidance;
7. general heuristic assumptions.

At the same precedence level, the narrower or more recently approved repository-specific instruction wins. Never let an agent adapter weaken canonical or project policy.

## Context loading

Load context in bounded stages:

1. repository state and ownership boundaries;
2. project profile and approved decisions;
3. active task and dependencies;
4. relevant source/configuration files;
5. test/build/deployment evidence;
6. selected adapter context.

Load only context needed for the active task. Prefer stable declarations and paths over entire repository dumps.

## Project context record

Maintain project facts in `.devkit/memory/project-context.md` and approved choices in `.devkit/memory/decisions.md`. Memory records must contain:

- evidence source;
- evidence class;
- owner or reviewer;
- timestamp;
- scope;
- status: `draft`, `confirmed`, or `superseded`;
- supersession reference when applicable.

Do not store secrets or secret-bearing environment dumps in memory.

## Context prioritization

Prioritize context in this order:

- safety and approval constraints;
- explicit scope and acceptance criteria;
- active task dependencies;
- repository-local conventions;
- verified project facts;
- relevant source and tests;
- optional historical context.

Trim lower-priority context first when limits are reached. Never trim an unresolved safety constraint or approval decision.

## Memory management

- Memory is supporting evidence, not executable policy.
- `draft` findings are provisional and must not block or authorize work.
- `confirmed` facts require an owner or verifiable repository source.
- `superseded` records remain for traceability and must not override the current record.
- A memory entry that is contradicted by repository evidence is not current.
- Update memory only through an explicit, reviewable change.

## Context handoffs

Every handoff must include:

```yaml
handoff:
  task_id: "task.id"
  completed: []
  evidence: []
  unresolved: []
  next_actions: []
  approvals_needed: []
  conflicting_context: []
```

The receiving execution must verify, not assume, that the handoff facts remain current.

## Preventing conflicting instructions

- Identify the source and precedence of every conflicting instruction.
- Ask for human resolution when no rule determines precedence.
- Do not merge incompatible requirements into a silent compromise.
- Report a conflict and stop affected work if proceeding could violate policy or change accepted scope.
- Adapter instructions are never authoritative over canonical core policy or project-owned policy.
