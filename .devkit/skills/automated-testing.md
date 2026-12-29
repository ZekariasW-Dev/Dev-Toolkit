# Automated Testing

## Purpose

Create focused automated checks that detect regression in accepted behavior with reliable evidence.

## Trigger conditions

Use for new/changed behavior, bug fixes, risky refactors, or test-gap remediation.

## Required context

Acceptance criteria, project test profile, fixtures, dependencies, and data safety boundaries.

## Inputs and outputs

Input: behavior and risks. Output: test plan/cases, fixtures, command results, and uncovered areas.

## Execution procedure

1. Map each criterion to positive, negative, boundary, and regression cases.
2. Select the lowest reliable test boundary supported by the project.
3. Build isolated, deterministic fixtures; avoid production data.
4. Run targeted tests and report exact outcomes and limitations.

## Relevant tools and commands

Use project-declared test runner and scripts only. Do not assume a framework from file names alone.

## Validation and acceptance criteria

Tests fail for the intended defect, pass after repair, and remain isolated; required gate evidence is recorded.

## Failure and stop conditions

Stop if test target may mutate non-disposable data, if failures are hidden, or if expected behavior lacks an owner.

## Security considerations

Fixtures contain synthetic/minimized data; credentials are injected only through approved test mechanisms and never logged.

## Practical example

A queue consumer test uses an in-memory or project-approved disposable broker fixture and verifies duplicate delivery; it does not connect to production Kafka/RabbitMQ.

## Evaluation test cases

- A regression test demonstrably detects the target failure.
- Test skips are not counted as passes.
- Repeated runs do not leak state or depend on execution order.

## Core reference

[Evidence management](../core/evidence-management.md) defines gate result and test evidence requirements.
