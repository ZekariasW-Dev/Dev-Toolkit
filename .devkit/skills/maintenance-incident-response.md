# Maintenance and Incident Response

## Purpose

Support safe routine maintenance and coordinated incident work while preserving evidence, communication, and recovery control.

## Trigger conditions

Use for dependency/runtime upkeep, operational degradation, incident triage, or follow-up actions.

## Required context

Service/repository owner, incident severity or maintenance scope, current impact, authorized access, and communication policy.

## Inputs and outputs

Input: observed issue/change request. Output: triage timeline, bounded actions, maintenance evidence, recovery state, and follow-ups.

## Execution procedure

1. Classify impact and establish incident/maintenance owner.
2. Preserve timeline and evidence; separate facts from hypotheses.
3. Choose low-blast-radius diagnostics or approved reversible mitigation.
4. Verify recovery, communicate status through approved channels, and record corrective actions.

## Relevant tools and commands

Use existing runbooks, status/observability tools, dependency checks, and project maintenance commands; production actions require scoped approval.

## Validation and acceptance criteria

Impact and status are current; actions authorized; recovery or remaining degradation evidenced; follow-ups have owners.

## Failure and stop conditions

Stop and escalate suspected compromise, data loss, unclear blast radius, unauthorized access need, or irreversible remediation.

## Security considerations

Protect incident logs and personal data; do not paste secrets into tickets; preserve relevant evidence according to policy.

## Practical example

For elevated error rates, compare service indicators with a known baseline, isolate the affected dependency, and avoid restarting all instances absent evidence and approval.

## Evaluation test cases

- Incident update labels hypotheses and verified facts separately.
- Mitigation records owner, effect, and rollback trigger.
- Post-incident action includes a verifiable owner and due condition.

## Core reference

[Approval governance](../core/approval-governance.md) defines production and destructive-action escalation.
