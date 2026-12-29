# Project Context

## Status

Status: `draft`

No project-specific stack, architecture, command, database, or deployment facts are pre-populated by the toolkit installer. Record findings only after repository discovery; do not treat a missing finding as evidence that a technology is absent.

## Project profile

No project profile findings are recorded by the installer. After discovery, record each finding with its category, value, evidence source, evidence class, confidence from `0` to `1`, owner-confirmation status, and timestamp. Distinguish an uninspected value from an observed absence.

## Confirmed commands

No project commands are recorded by the installer. Add build, test, lint, or deploy commands only when found in repository configuration or confirmed by the project owner. Do not infer commands from a detected framework.

## Context and safety

- Record source, evidence class, timestamp, scope, and confirmation status for findings.
- Do not store credentials, connection strings, environment dumps, or secret values.
- Project memory is supporting context, not approval or executable policy.
- Supersede outdated facts with a traceable replacement rather than silently deleting them.
