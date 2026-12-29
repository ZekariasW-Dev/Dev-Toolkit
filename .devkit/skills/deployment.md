# Deployment

## Purpose

Plan and execute an authorized change to a declared environment with preflight, verification, and rollback evidence.

## Trigger conditions

Use for deploying, rolling back, promoting, or changing environment configuration.

## Required context

Named target/environment owner, release identity, gate evidence, change window, approvals, and rollback plan.

## Inputs and outputs

Input: approved deployment plan. Output: deployment record, verification results, and residual/rollback state.

## Execution procedure

1. Confirm exact target and artifact identity; distinguish non-production from production.
2. Review gates, migrations, blast radius, backup, rollback, and named approval.
3. Execute only approved steps through project-declared tooling.
4. Verify health and user-facing behavior; record outcome and next action.

## Relevant tools and commands

Use only the repository's documented deployment mechanism and environment-scoped credentials; no cloud vendor is assumed.

## Validation and acceptance criteria

Preflight gates pass; approval is in scope; post-deploy checks pass or degraded state is reported; rollback remains actionable.

## Failure and stop conditions

Stop on missing approval, wrong/ambiguous target, failed gate, unknown migration state, or unverified recovery path.

## Security considerations

Never expose deploy credentials; minimize privilege; preserve audit records and avoid broad public exposure.

## Practical example

Promote a verified artifact from staging only after its digest matches the tested artifact and the production approver confirms target/version.

## Evaluation test cases

- Production deploy blocked without named approval.
- Failed health check records failure and invokes only approved rollback.
- Artifact identity is verified before action.

## Core reference

[Approval governance](../core/approval-governance.md) defines production deployment and rollback approvals.
