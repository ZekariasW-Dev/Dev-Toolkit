---
name: deployment
description: Use when preparing or executing a deployment, release, environment change, or production-readiness review.
---

# V10 Deployment

1. Read the canonical [deployment skill](../../../.devkit/skills/deployment.md), [deployment workflow](../../../.devkit/workflows/deployment.md), and `.devkit/core/approval-governance.md`.
2. Detect the real deployment target and inspect declared build/test, environment, secret, and migration practices. Do not infer a provider or target.
3. Verify artifacts and relevant gates; plan environment checks, migration safety, health verification, and rollback/recovery.
4. Stop before any production action until an authorized human explicitly approves the exact target and action. Never print secret values.
5. After approved execution, verify live health only within authorization and report exact evidence, failures, and recovery status.

If deployment access or approval is absent, deliver a plan only; do not imply that a deployment occurred.
