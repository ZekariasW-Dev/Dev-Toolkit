# Operating Principles

## Purpose

This document defines engineering standards for the universal core. It is agent-independent and stack-independent.

## Engineering standards

- Prefer the smallest complete change that satisfies a verified requirement.
- Preserve existing behavior unless the requirement or evidence requires a change.
- Use repository conventions, existing tools, and established commands before introducing alternatives.
- Make public behavior, interfaces, schemas, and security-sensitive changes explicit.
- Keep changes reversible and avoid destructive operations by default.
- Separate facts, observations, assumptions, and recommendations.
- Use evidence from the repository, build/test output, runtime behavior, or approved specifications.
- Do not present a guess, vendor behavior, or unverified compatibility claim as fact.
- Stop and report when required information is missing or contradicts an existing decision.

## Production-first development

- Treat configuration, data migrations, secrets, permissions, rollback, and observability as product requirements.
- Build for the least-privilege environment available.
- Make failure behavior visible and actionable; never convert a failed check into a success.
- Validate the smallest relevant test surface first, then expand only when evidence requires it.
- Preserve auditability for consequential and security-sensitive changes.
- Do not add deployment behavior without a deployment owner and verified target commands.

## Evidence-based decisions

Every conclusion should carry an evidence class:

| Evidence class | Meaning |
|---|---|
| `observed` | Directly confirmed in files, commands, runtime, or approved records |
| `inferred` | A reasonable conclusion with stated supporting evidence and uncertainty |
| `reported` | Supplied by a user or another system but not independently verified |
| `assumption` | A temporary premise that must be confirmed before it becomes a decision |

When evidence conflicts, report the conflict, preserve the safer interpretation, and do not overwrite the repository to resolve uncertainty.

## Review and handoffs

- Human review is required for required approvals in `approval-governance.md`.
- A handoff must identify completed work, evidence, unresolved decisions, and next action.
- The receiving role or agent must not infer access or approval that was not explicitly transferred.
- Adapter-specific rendering belongs in adapters, not this core.

## Validation rules

1. Use explicit file and command references for implementation claims.
2. Report test failures, missing tools, and unavailable evidence without inventing results.
3. Reject a workflow transition if a required quality gate is not executed or its result is unavailable.
4. Use [task-management.md](./task-management.md) for completion criteria and [evidence-management.md](./evidence-management.md) for recorded proof.
5. Use [approval-governance.md](./approval-governance.md) for high-risk or destructive actions.

## Stop conditions

Stop and ask for direction when:

- requirements conflict or are ambiguous enough to change implementation approach;
- a destructive or production-impacting action lacks required approval;
- evidence contradicts a repository policy or memory record;
- a required tool or secret is unavailable and no safe alternative exists;
- continuing could expose credentials or violate a declared permission boundary.
