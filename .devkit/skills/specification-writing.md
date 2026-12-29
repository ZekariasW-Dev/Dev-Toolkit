# Specification Writing

## Purpose

Produce a concise, reviewable specification connecting validated needs to behavior and verification.

## Trigger conditions

Use after requirements are sufficiently understood and before multi-boundary or high-impact implementation.

## Required context

Approved requirements, project conventions, constraints, relevant architecture, and unresolved decisions.

## Inputs and outputs

Input: requirement set and evidence. Output: versioned specification with scope, behavior, interfaces/data, failure cases, acceptance, and references.

## Execution procedure

1. Reconcile sources and identify contradictions.
2. State goals, non-goals, actors, and externally visible behavior.
3. Describe data/interface changes and failure/rollback paths only where evidenced.
4. Map acceptance cases and decisions; mark open items and owners.

## Relevant tools and commands

Use existing documentation format and links; validate repository links with available project checks.

## Validation and acceptance criteria

Each requirement is covered or explicitly deferred; no invented implementation detail is presented as approved; reviewers can test acceptance.

## Failure and stop conditions

Stop on unresolved product/security decisions that alter architecture, scope, or data handling.

## Security considerations

Do not include real credentials, personal records, or exploitable operational details beyond authorized need.

## Practical example

For a payment-status change, specify allowed states, idempotent retry behavior, webhook trust validation, and reconciliation ownership; defer provider choice if unapproved.

## Evaluation test cases

- Specification traces all accepted requirements.
- Open decisions are visibly marked and have owners.
- Success and failure paths have verifiable acceptance cases.

## Core reference

[Evidence management](../core/evidence-management.md) defines honest validation and result reporting.
