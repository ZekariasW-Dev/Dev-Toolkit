# Frontend Engineering

## Purpose

Implement client behavior using the framework and conventions detected in the project.

## Trigger conditions

Use for browser/UI source changes, state management, routing, rendering, or client integration.

## Required context

Project profile, accepted UX behavior, API contract, component system, test/build commands, and security constraints.

## Inputs and outputs

Input: acceptance criteria and relevant code. Output: focused UI implementation, tests, and evidence.

## Execution procedure

1. Detect current framework/runtime and locate the closest existing pattern.
2. Trace user state, network states, and trust boundaries.
3. Implement semantic, accessible, bounded changes without unrelated framework migration.
4. Test success/error states and run declared project gates.

## Relevant tools and commands

React, Next.js, Vue, Angular, and Svelte are conditional framework examples. Use only repository-declared package scripts, test runners, and browser/accessibility tooling.

## Validation and acceptance criteria

Acceptance behavior passes; relevant tests/build pass; keyboard, responsive, error, and loading behavior are checked where applicable.

## Failure and stop conditions

Stop on missing API/design decisions, unsafe data handling, dependency conflict, or a required check that cannot run.

## Security considerations

Treat client input as untrusted; do not rely on UI-only authorization; avoid leaking tokens or private data in client bundles/logs.

## Practical example

In an evidenced Next.js app, preserve server/client boundaries already used; in an evidenced Svelte app, follow existing store and route patterns instead of porting React conventions.

## Evaluation test cases

- Existing framework is reused, not replaced.
- Unauthorized API response is not rendered as success.
- Error and keyboard interactions have tests or documented manual evidence.

## Core reference

[Project detection](../core/project-detection.md) governs stack discovery and prevents forced technology choices.
