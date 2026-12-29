# Architecture Design

## Purpose

Design system boundaries and quality tradeoffs that fit the evidenced project and accepted requirements.

## Trigger conditions

Use for cross-component changes, new system boundaries, material non-functional constraints, or risky migrations.

## Required context

Requirements, project profile, current architecture, quality attributes, operations, security policy, and decision owner.

## Inputs and outputs

Input: constraints and requirements. Output: component/interface view, alternatives, tradeoffs, risks, and validation plan.

## Execution procedure

1. Confirm current-state facts and quality goals.
2. Identify boundaries, data flows, external dependencies, and failure modes.
3. Compare the smallest viable alternatives against explicit criteria.
4. Record chosen approach, rejected options, reversibility, and checks.

## Relevant tools and commands

Use repository diagrams/docs and existing dependency/build inspection. Architecture tools are optional and project-selected.

## Validation and acceptance criteria

Design traces to requirements; risks and assumptions are explicit; target constraints are evidenced; no unsupported stack mandate.

## Failure and stop conditions

Stop for unresolved trust boundaries, irreversible data design, material cost/availability tradeoffs, or conflicting constraints.

## Security considerations

Model trust boundaries, least privilege, data classification, failure isolation, and secret flows.

## Practical example

A service split is justified only if deployment/ownership or scaling evidence supports it; a modular boundary inside the existing application may be lower risk.

## Evaluation test cases

- Alternatives are compared using declared criteria.
- A familiar technology is not selected without project fit evidence.
- Failure and migration paths are represented.

## Core reference

[Operating principles](../core/operating-principles.md) define evidence classes and non-assumption rules.
