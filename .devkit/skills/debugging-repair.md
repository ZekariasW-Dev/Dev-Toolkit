# Debugging and Repair

## Purpose

Diagnose a reproducible defect, repair its root cause, and add proportionate regression evidence.

## Trigger conditions

Use for a reported bug, failing test/build, unexpected behavior, or incident follow-up outside active response.

## Required context

Expected/observed behavior, reproduction scope, affected version, safe environment, and relevant logs/tests.

## Inputs and outputs

Input: failure evidence. Output: reproduction or blocker, root cause, minimal repair, regression test, and residual risk.

## Execution procedure

1. Preserve baseline and reproduce safely.
2. Narrow by code path and test competing hypotheses.
3. Patch root cause rather than suppressing symptom.
4. Re-run failure case and adjacent regression checks.

## Relevant tools and commands

Use project-declared test/debug/log tools; redact logs before sharing. Avoid production commands unless approved.

## Validation and acceptance criteria

Failure is resolved in a repeatable test or verified path; no hidden retry, swallowed exception, or unrelated workaround.

## Failure and stop conditions

Stop if reproduction requires unsafe production access, data mutation, or unapproved instrumentation.

## Security considerations

Protect logs and dumps; do not expose credentials, personal data, or sensitive payloads.

## Practical example

If a test fails due to time-zone assumptions, isolate the conversion boundary and add a fixed-clock/time-zone test instead of weakening the assertion.

## Evaluation test cases

- Root-cause evidence distinguishes cause from symptom.
- Regression test fails before and passes after the fix when feasible.
- Missing reproduction is reported as a limitation, not claimed fixed.

## Core reference

[Evidence management](../core/evidence-management.md) defines failure and limitation reporting.
