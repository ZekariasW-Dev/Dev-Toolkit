# Requirements Engineering

## Purpose

Turn an outcome into traceable, testable requirements with uncertainties exposed.

## Trigger conditions

Use when scope, behavior, users, business rules, or acceptance is unclear or changing.

## Required context

Problem evidence, stakeholders/owners, project constraints, current workflow, and decision authority.

## Inputs and outputs

Input: need and evidence. Output: atomic requirement set, priorities, assumptions, dependencies, acceptance criteria, and open decisions.

## Execution procedure

1. Identify actors, goals, constraints, and current pain.
2. Separate observed, reported, inferred, and assumed statements.
3. Write observable behavior and negative/exception cases.
4. Trace each requirement to source and a verification method; ask about conflicts.

## Relevant tools and commands

Use existing issue/specification trackers and repository docs. No framework-specific command is required.

## Validation and acceptance criteria

Requirements are unambiguous, testable, scoped, source-attributed, and reviewed by an authorized owner.

## Failure and stop conditions

Block conflicting stakeholder rules, missing authority, legal ambiguity, or acceptance criteria that require invented facts.

## Security considerations

Minimize personal data in examples and artifacts; flag privacy, access-control, and retention requirements early.

## Practical example

Instead of “search should be fast,” specify an owner-approved percentile and workload after measuring baseline; leave threshold unresolved until agreed.

## Evaluation test cases

- Ambiguous adjective is converted to a measurable question, not a made-up threshold.
- Requirements include denied/empty/error cases where relevant.
- Each requirement traces to evidence or is labeled an assumption.

## Core reference

[Task management](../core/task-management.md) defines dependency and completion evidence for requirement work.
