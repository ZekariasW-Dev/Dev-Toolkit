# Database Modeling

## Purpose

Model data structures and transitions around domain invariants, observed access patterns, and the datastore already in use.

## Trigger conditions

Use for new persisted data, schema changes, access-pattern changes, retention, or migration planning.

## Required context

Domain rules, datastore evidence, data classification, query patterns, workload, backup, and migration owner.

## Inputs and outputs

Input: entities, invariants, access patterns. Output: logical/physical model, constraints/index rationale, migration and verification plan.

## Execution procedure

1. Discover actual datastore and schema; separate dev configuration from production claims.
2. Define ownership, cardinality, lifecycle, constraints, and access patterns.
3. Select relational, document, key-value, or other modeling only when requirements support it.
4. Plan migration, compatibility, backup/restore, data checks, and rollback/forward-fix.

## Relevant tools and commands

Use existing migration/model tooling from the project profile. PostgreSQL, MySQL, MongoDB, and SQL Server are conditional examples, not defaults.

## Validation and acceptance criteria

Constraints enforce invariants; representative queries are tested; migration and recovery are reviewed; sensitive data is minimized.

## Failure and stop conditions

Stop if target database, data loss tolerance, backup status, or migration rollback is unknown.

## Security considerations

Never use production data in fixtures; avoid credentials in commands/logs; apply least privilege and retention policy.

## Practical example

For an evidenced PostgreSQL app, a uniqueness invariant may be enforced by a database constraint; for an evidenced MongoDB app, equivalent uniqueness must be checked against its actual index and write semantics.

## Evaluation test cases

- A dependency alone does not select the production datastore.
- Migration test covers invalid/duplicate data and rollback or forward-fix.
- Index proposal is tied to a measured/declared query.

## Core reference

[Approval governance](../core/approval-governance.md) defines migration and data-loss approval requirements.
