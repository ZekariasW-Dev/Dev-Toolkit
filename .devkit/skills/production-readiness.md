# Production Readiness

## Purpose

Assess whether a change or service has evidence-backed operational, security, and recovery readiness for production use.

## Trigger conditions

Use before first production launch, material architecture change, release, or readiness review.

## Required context

Service owner, target environment, SLO/criticality, architecture, quality/security evidence, support, and recovery policy.

## Inputs and outputs

Input: service/change and policy. Output: readiness checklist, evidence gaps, blockers, owners, and go/no-go recommendation.

## Execution procedure

1. Confirm service criticality, owner, dependencies, and data class.
2. Review tests, security, access, monitoring, capacity, backup/restore, incident response, and rollback.
3. Mark each item pass/fail/blocked/skipped/waived with evidence.
4. Escalate blocking gaps; only an authorized human makes go/no-go decision.

## Relevant tools and commands

Use existing SLO, security, backup, deployment, and quality-gate evidence. Do not invent a cloud or monitoring stack.

## Validation and acceptance criteria

Critical readiness items have recent evidence and named owners; waivers are scoped/valid; recommendation is not represented as approval.

## Failure and stop conditions

Block recommendation on unknown owner, critical security/data risk, absent recovery proof, or failed required gate.

## Security considerations

Check secret lifecycle, least privilege, data retention, audit, incident contacts, and external exposure.

## Practical example

A service with a documented backup is not ready solely from documentation; require restore evidence for a representative dataset or report the gap.

## Evaluation test cases

- Readiness distinguishes missing evidence from failure.
- Expired waiver does not satisfy a gate.
- Recommendation does not deploy or approve release.

## Core reference

[Evidence management](../core/evidence-management.md) defines readiness evidence states and reporting.
