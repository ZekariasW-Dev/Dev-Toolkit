# Backend Engineering

## Purpose

Implement server behavior around domain invariants, authorized contracts, and actual runtime conventions.

## Trigger conditions

Use for service/domain logic, persistence, background processing, or server integration.

## Required context

Project profile, API/domain contract, datastore, permissions, migration risk, and declared test/build commands.

## Inputs and outputs

Input: behavior and constraints. Output: focused server change, tests, data/interface impact, and evidence.

## Execution procedure

1. Verify language, runtime, framework, persistence, and calling path.
2. Identify invariant, trust boundary, expected failures, and retry behavior.
3. Implement the smallest cohesive change with safe validation and observability.
4. Test success, invalid input, unauthorized access, and dependency failures.

## Relevant tools and commands

Examples include Node.js with NestJS/Express/Hono, Python with Django/Flask/FastAPI, Java with Spring Boot, C# with ASP.NET, PHP with Laravel, Go, and Rust. Activate only the detected stack and its declared project commands.

## Validation and acceptance criteria

Domain behavior and auth are tested; data/contracts stay consistent; project gates pass or are honestly blocked.

## Failure and stop conditions

Stop on unclear domain invariant, unknown production data target, breaking interface, or unapproved migration.

## Security considerations

Validate inputs, enforce server-side authorization, minimize logs, and never embed secrets.

## Practical example

In a repository already using FastAPI, add a route through its existing dependency/auth pattern; do not introduce NestJS because it appears in this catalog.

## Evaluation test cases

- A failing dependency returns an explicit non-success outcome.
- Authorization is verified at the server boundary.
- New stack/dependency is not added without justification and review.

## Core reference

[Approval governance](../core/approval-governance.md) defines data migration, secret, and production safeguards.
