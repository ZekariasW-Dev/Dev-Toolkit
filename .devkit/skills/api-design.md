# API Design

## Purpose

Define stable, understandable, and secure service contracts for actual consumers.

## Trigger conditions

Use for a new endpoint/event contract, changed schema, versioning, or consumer compatibility work.

## Required context

Use cases, consumer inventory, protocol, domain rules, auth policy, error conventions, and versioning policy.

## Inputs and outputs

Input: behavior and consumers. Output: contract/schema, validation and error semantics, compatibility plan, and contract tests.

## Execution procedure

1. Inspect existing protocol and conventions.
2. Define inputs, outputs, errors, authorization, idempotency, and pagination where relevant.
3. Assess compatibility and retries with actual consumers.
4. Specify contract tests and deprecation/migration path.

## Relevant tools and commands

Use existing OpenAPI, GraphQL, RPC, event-schema, or framework validators only when present and declared.

## Validation and acceptance criteria

Schema validates; consumer expectations are covered; unauthorized and invalid requests fail safely; changes are compatible or explicitly approved.

## Failure and stop conditions

Stop for unknown public consumers, unapproved breaking change, or unresolved auth/data contract.

## Security considerations

Validate input at trust boundaries; avoid excessive data disclosure; distinguish authentication from authorization.

## Practical example

A documented HTTP API can add an optional response field compatibly if consumers tolerate unknown fields; changing a required enum/state needs consumer review and migration evidence.

## Evaluation test cases

- Error schema covers invalid and unauthorized cases.
- Retryable mutation declares idempotency semantics.
- Breaking change is flagged rather than silently versioned.

## Core reference

[Approval governance](../core/approval-governance.md) defines approval boundaries for public or breaking changes.
