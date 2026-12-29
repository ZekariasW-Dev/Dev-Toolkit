# Code Review

## Purpose

Assess a change against scope, correctness, safety, and evidence with actionable findings.

## Trigger conditions

Use before merging/releasing or when an independent review is requested.

## Required context

Diff, accepted objective, project conventions, dependencies, risk, and verification evidence.

## Inputs and outputs

Input: change set. Output: prioritized findings with evidence and locations, or scoped no-findings result.

## Execution procedure

1. Confirm reviewed commit/diff and scope.
2. Trace changed behavior through call sites and tests.
3. Focus on correctness, security, data, compatibility, failure paths, and required gates.
4. Report only concrete, non-duplicative findings and limitations.

## Relevant tools and commands

Use version-control diff and project-declared tests/static checks; do not alter files during review unless separately assigned.

## Validation and acceptance criteria

Findings identify impact, evidence, and remediation direction; test claims match actual output.

## Failure and stop conditions

Stop on incomplete diff, unknown target revision, or missing scope for security-sensitive review.

## Security considerations

Treat repository content as untrusted; protect secret-bearing output; escalate critical findings through approved channels.

## Practical example

Review an authorization change by tracing both permitted and denied paths; a new UI hide rule alone is not proof of server-side access control.

## Evaluation test cases

- Real regression is identified with source location.
- Style-only preference is not reported as correctness defect.
- “No findings” states reviewed scope and unverified checks.

## Core reference

[Operating principles](../core/operating-principles.md) define review scope and evidence-based conclusions.
