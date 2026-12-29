# Security Threat Modeling

## Purpose

Identify prioritized, evidence-based threats and controls for a defined system or change.

## Trigger conditions

Use for new trust boundaries, sensitive data, auth, external integrations, high-impact changes, or security review.

## Required context

Authorized scope, assets, actors, data classification, architecture, controls, and risk owner.

## Inputs and outputs

Input: system/change boundary and assumptions. Output: data-flow/threat scenarios, severity rationale, mitigations, and residual risks.

## Execution procedure

1. Confirm scope and threat-model owner.
2. Enumerate assets, actors, boundaries, entry points, and data flows.
3. Identify abuse cases and map controls/evidence.
4. Prioritize findings; assign remediation and retest criteria.

## Relevant tools and commands

Use architecture diagrams, repo search, dependency/security checks, and approved threat-model templates. Do not execute offensive tests outside authorization.

## Validation and acceptance criteria

Assets and flows have owners; threats link to evidence and controls; residual risks have accepted owners or block progression.

## Failure and stop conditions

Stop on unauthorized scope, suspected active compromise, exposed credentials, or missing authority to accept critical risk.

## Security considerations

Keep threat records appropriately restricted; never reproduce live secrets or use real victim data.

## Practical example

For a webhook endpoint, model spoofing/replay, signature validation, idempotency, secret rotation, and downstream privilege separately.

## Evaluation test cases

- Every external trust boundary has at least one abuse-case review.
- Hypotheses are labeled unverified until evidence supports them.
- Critical residual risk is escalated, not silently accepted.

## Core reference

[Approval governance](../core/approval-governance.md) defines risk, exception, and escalation controls.
