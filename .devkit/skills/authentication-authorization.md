# Authentication and Authorization

## Purpose

Design or change identity and access control so authentication proves identity and authorization limits each action to intended policy.

## Trigger conditions

Use for sign-in, sessions, tokens, roles, permissions, account recovery, or protected data/actions.

## Required context

Identity model, threat boundary, user/resource/action matrix, data classification, approved provider, and recovery owner.

## Inputs and outputs

Input: access requirements. Output: trust-flow, policy rules, implementation/test plan, and operational/security evidence.

## Execution procedure

1. Map principals, resources, actions, trust boundaries, and lifecycle.
2. Reuse an approved identity provider and existing security primitives.
3. Define deny-by-default authorization and session/token handling.
4. Test anonymous, authenticated, unauthorized, revoked, and recovery cases.

## Relevant tools and commands

Use repository auth middleware and approved identity integration. No provider, token library, or shell command is assumed.

## Validation and acceptance criteria

Every protected action has an explicit authorization rule; failures deny access; session lifecycle and recovery are tested.

## Failure and stop conditions

Stop if identity ownership, account recovery, provider approval, or sensitive-data policy is unclear.

## Security considerations

Never log tokens/passwords; protect secrets; rate-limit abuse paths where required; avoid security by hidden UI or client checks.

## Practical example

For a resource owned by a user, verify ownership in the server-side operation even when the client route is hidden from other users.

## Evaluation test cases

- Anonymous and wrong-owner requests are denied.
- Revoked credentials stop granting access.
- Logs and error responses contain no credential values.

## Core reference

[Approval governance](../core/approval-governance.md) defines secret protection and privilege-change approval.
