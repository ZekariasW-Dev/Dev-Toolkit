---
name: deploy
description: Prepare or carry out a deployment only through the V10 gates and explicit production approval.
argument-hint: '[target environment and release scope]'
agent: agent
---

**Local harness only.** In Copilot Agent Mode, use the Deployment skill entrypoint and follow `.devkit/workflows/deployment.md`.

Inspect the repository's actual deployment system, approved target, build/test evidence, environment configuration, secret handling, migrations, and rollback plan. Do not infer a provider or execute a production action. Validate declared gates and report the proposed target and exact action. Stop before production until an authorized human explicitly approves that target/action. After any authorized release, verify live health only within scope and report evidence and recovery status.
