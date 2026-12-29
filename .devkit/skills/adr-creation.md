# ADR Creation

## Purpose

Capture one durable architectural decision and its context so future maintainers can understand consequences.

## Trigger conditions

Use when a choice materially affects boundaries, data, security, operations, compatibility, or future change cost.

## Required context

Decision owner, options, constraints, evidence, status, and existing ADR numbering/format.

## Inputs and outputs

Input: proposed decision and alternatives. Output: repository-conformant ADR with context, decision, consequences, and status.

## Execution procedure

1. Check for an existing decision or superseding ADR.
2. State the problem and constraints without embedding the preferred answer.
3. Compare viable options and evidence; record rejected alternatives.
4. Capture decision owner, date, consequences, validation, and supersession links.

## Relevant tools and commands

Follow existing ADR location/template; use version-control history to avoid duplicate IDs.

## Validation and acceptance criteria

One decision per ADR; sources and uncertainty are clear; status and consequences are explicit; links resolve.

## Failure and stop conditions

Do not mark accepted without authority; stop if decision scope or owner is unclear.

## Security considerations

Do not persist secrets or sensitive threat details outside approved security records.

## Practical example

An ADR comparing the existing relational datastore with a document store records measured access patterns and migration cost, not “document databases scale better” as an unsupported fact.

## Evaluation test cases

- Accepted choice names its approver and consequences.
- Superseding decision links to the prior record.
- Unresolved choice remains proposed, not accepted.

## Core reference

[Context management](../core/context-management.md) defines decision precedence and memory status.
