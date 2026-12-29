# Approval Governance

## Purpose

Approval governance defines mandatory controls for consequential actions. It is adapter-independent and provides the canonical policy referenced by all workflows.

## Risk classes

| Risk | Examples | Required control |
|---|---|---|
| `low` | documentation-only work, isolated reversible edits | repository review as defined by project |
| `medium` | source changes, dependencies, local configuration, non-production migration | project quality gates and review |
| `high` | destructive local operations, secret handling, external services, privilege changes | explicit human approval |
| `critical` | production deployment, data loss/destruction, broad database migration, irreversible external action | named human approver, recorded evidence, and rollback verification |

Approval state must be `pending`, `approved`, or `denied`; it must identify the approver and scope. Absence of approval is not approval.

## High-risk actions

Require explicit human approval before:

- deleting files or directories;
- resetting, rewriting, force-pushing, or discarding repository history;
- changing production infrastructure or deployment state;
- modifying identity, authorization, firewall, network, or privilege policy;
- accessing or exporting sensitive data;
- publishing, releasing, or notifying external parties;
- running irreversible or broadly destructive commands.

The approver must understand the target, expected effect, and rollback. A generic consent command does not substitute for a task-specific approval.

## Production deployment

Production deployment is `critical` unless a project owner can document a lower validated environment class.

Required evidence before deployment:

- exact target and release identifier;
- applicable test/build/evidence results;
- change summary and rollback plan;
- migration and dependency impact;
- security findings and unresolved exceptions;
- named approver and approval scope;
- post-deployment verification plan.

Deployment must stop on failed gates, missing approvals, unresolved migrations, or unavailable rollback.

## Database migrations

Database migration safeguards apply to schema, data, permissions, and retention changes:

- use a reversible or explicitly accepted irreversible plan;
- verify the migration against a representative copy or approved fixture;
- identify backup/restore or forward-fix procedure;
- verify expected row or object counts and constraints where available;
- require separate approval for destructive or production migrations;
- stop if migration state, target, or rollback cannot be established.

The migration implementation must not expose secrets in logs or evidence files.

## Secret protection

- Never request secrets through source prompts or commit secret values.
- Never copy environment dumps, key stores, credential files, or decrypted secret values into memory or evidence.
- Reference secret names or approved secret-manager locations, not values.
- Detect and stop if secret-like data appears in generated output or logs; preserve an actionable report without reproducing the secret.
- Rotate or revoke a secret through the owner's approved process if exposure occurs; do not treat editing the repository alone as remediation.

## Safe rollback

Every medium-or-higher-risk change should declare rollback or forward-fix behavior.

A rollback plan must state:

- trigger and detection method;
- rollback owner;
- exact rollback scope;
- data and migration compatibility;
- verification after rollback;
- maximum acceptable downtime or data-loss condition.

Rollback is not considered safe solely because a command has a “down” mode. It must be validated or explicitly risk-accepted by the appropriate owner.

## Exceptions and waivers

A waiver requires:

- owner and approver;
- gate or policy being waived;
- evidence and stated risk;
- scope;
- expiration;
- compensation or monitoring.

Expired waivers are inactive. Adapters cannot grant waivers.

## Failure and stop conditions

Stop and report when:

- approval is missing, expired, out of scope, or cannot be attributed;
- a target or rollback is ambiguous;
- secret handling is uncertain;
- policy and task requirements conflict;
- an action could be irreversible and the required critical approval is absent.
