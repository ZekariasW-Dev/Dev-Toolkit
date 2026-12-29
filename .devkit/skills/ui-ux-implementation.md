# UI/UX Implementation

## Purpose

Translate accepted interaction and accessibility requirements into a verifiable implementation plan.

## Trigger conditions

Use when a feature changes user flows, navigation, content, visual states, or accessibility behavior.

## Required context

User task, approved design system, target surfaces, accessibility policy, localization, and acceptance criteria.

## Inputs and outputs

Input: user flow and constraints. Output: state/interaction specification, component reuse plan, and acceptance scenarios.

## Execution procedure

1. Map user goal and existing flow.
2. Define loading, empty, success, error, disabled, and recovery states.
3. Apply semantic controls, focus/keyboard, responsive and localization behavior.
4. Hand off measurable behavior to implementation and test owners.

## Relevant tools and commands

Inspect existing design assets/components; use declared accessibility or visual test tools only when configured.

## Validation and acceptance criteria

Primary flows are understandable; keyboard/focus and accessible names are defined; states and acceptance are testable.

## Failure and stop conditions

Stop when user intent, consent, data display, or accessibility exception lacks an authorized decision.

## Security considerations

Do not design dark patterns, expose sensitive information by default, or imply authorization from hidden UI state.

## Practical example

In an existing Vue app, a form should preserve entered non-sensitive fields after a recoverable validation error and announce the error; do not introduce Vue if the project uses another framework.

## Evaluation test cases

- Empty/error states are defined.
- Keyboard interaction reaches and announces all controls.
- Sensitive display has an explicit access decision.

## Core reference

[Operating principles](../core/operating-principles.md) define evidence-based decision and review standards.
