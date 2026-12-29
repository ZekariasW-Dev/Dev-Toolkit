---
name: Database
description: Use for schema, migration, query, persistence, data retention, or database model changes.
applyTo: '**/migrations/**, **/migration/**, **/schema/**, **/schemas/**, **/*.sql, **/*.prisma, **/*database*.yaml, **/*database*.yml, **/*database*.json'
---

Inspect the existing datastore, schema, migration conventions, data classification, and access patterns. Follow the canonical [database modeling skill](../../.devkit/skills/database-modeling.md) and `.devkit/core/approval-governance.md`.

Do not treat database markers or examples as proof of the production database. Never expose connection strings or real records. Require a reviewed migration, representative safe validation, and an approved rollback/forward-fix plan; destructive or production migrations require explicit scoped human approval.
