# CI/CD

## Purpose

Improve automated change validation and delivery using the repository's existing CI system and policy.

## Trigger conditions

Use for pipeline changes, quality gates, build/test automation, artifact flow, or delivery controls.

## Required context

Current workflow provider, project commands, trust boundaries, secrets policy, artifact needs, and release owner.

## Inputs and outputs

Input: delivery requirement. Output: minimal pipeline/config change, validation evidence, and security/rollback notes.

## Execution procedure

1. Inspect existing workflow and trigger/permission model.
2. Define required checks, artifact provenance, cache behavior, and failure semantics.
3. Apply least privilege, pinning/verification per repository policy, and secret isolation.
4. Validate syntax and test in non-production or safe workflow context.

## Relevant tools and commands

Use the CI provider and validators already configured; never assume GitHub Actions or a specific shell.

## Validation and acceptance criteria

Required gates fail closed; artifacts map to source revision; secrets are not exposed; pipeline can be reproduced or inspected.

## Failure and stop conditions

Stop if workflow can publish/deploy unexpectedly, token scope is unclear, or validation needs production credentials.

## Security considerations

Minimize token permissions, untrusted event execution, dependency supply-chain exposure, and log disclosure.

## Practical example

A monorepo pipeline selects affected packages based on declared workspace metadata; it does not skip security gates based on untrusted path input.

## Evaluation test cases

- Untrusted contribution cannot access deployment secrets.
- Failed required check blocks downstream release.
- Pipeline validator detects malformed config before enablement.

## Core reference

[Approval governance](../core/approval-governance.md) defines secret, privilege, and publication boundaries.
