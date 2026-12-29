---
name: Deployment
description: Use for CI/CD, infrastructure, deployment configuration, release automation, or environment operations.
applyTo: '**/.github/workflows/**, **/Dockerfile*, **/docker-compose*.yml, **/compose*.yaml, **/compose*.yml, **/k8s/**, **/kubernetes/**, **/helm/**, **/terraform/**, **/infra/**, **/deploy/**'
---

Detect the deployment and CI systems from repository evidence and follow their existing conventions. Apply the canonical [CI/CD skill](../../.devkit/skills/ci-cd.md), [deployment skill](../../.devkit/skills/deployment.md), and [deployment workflow](../../.devkit/workflows/deployment.md) as relevant.

Do not assume a cloud provider, environment, command, or secret location. Validate artifact identity, environment configuration without printing secret values, applicable gates, migration safety, and rollback. Production actions require explicit named human approval before execution.
