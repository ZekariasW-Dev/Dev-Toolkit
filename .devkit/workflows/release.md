# Release Workflow

## Purpose and trigger

Prepare a traceable, reproducible release candidate and coordinate a human-owned go/no-go and publication decision.

## Preconditions

Release owner, version policy, included changes, target channels, artifact process, support matrix, and publication authority are known.

## Required context

Change set, branch/tag state, build/test/security evidence, dependency/license policy, compatibility claims, release notes, and rollback/forward-fix owner.

## Required specialist roles

[Orchestrator](../agents/orchestrator.md), [Release Engineer](../agents/release-engineer.md), [Code Reviewer](../agents/code-reviewer.md), [Security Engineer](../agents/security-engineer.md), [QA Automation Engineer](../agents/qa-automation-engineer.md), and [SRE / Operations Engineer](../agents/sre-operations-engineer.md).

## Required skills

[Production readiness](../skills/production-readiness.md), [Code review](../skills/code-review.md), [Automated testing](../skills/automated-testing.md), [CI/CD](../skills/ci-cd.md), and [Deployment](../skills/deployment.md) if release includes deployment.

## Step-by-step execution

1. Establish release scope and verify version/tag conventions without rewriting history.
2. Check build, tests, security findings, migrations, compatibility, and artifact provenance.
3. Prepare release notes, known limitations, and support/migration guidance.
4. Verify artifact identity and signing process through approved tools.
5. Produce go/no-go evidence and request human authorization for publication.
6. Publish only after explicit scoped approval; deployment is handled by the deployment workflow.
7. Verify published artifact/metadata and record post-release monitoring handoff.

One orchestrator owns the release workflow. Checks can run in parallel only if independent; one integrator reconciles evidence. Signing/publication is serialized. Use sequential fallback when delegation is unavailable.

Follow the shared [workflow orchestration contract](./README.md) for ownership and no-overwrite rules.

## Input and output artifacts

Input: approved release scope and revision. Output: release checklist, notes, provenance/artifact record, approval, and verification. Use project release-doc conventions; use [workflow-final-report.md](../templates/workflow-final-report.md).

## Approval checkpoints

Named release authority approves go/no-go and publication. Signing, external announcement, protected tag/history changes, and production deployment require explicit scoped human approval. The workflow never publishes automatically.

## Quality gates

Require `repository.validation`, `build.relevant`, `test.relevant`, `security.dependency-and-source`, and applicable migration/readiness/deployment gates. Required failed or unavailable evidence blocks release.

## Validation commands

Use project-declared release/build/test/sign/verification commands and CI evidence. Verify command provenance and target before execution; do not assume tag, package, registry, or signing syntax.

## Failure and stop conditions

Stop on unreviewed changes, failed required gates, artifact/version mismatch, missing provenance, unresolved critical findings, unauthorized signing/publication, or unsupported compatibility claims.

## Rollback or recovery

Before publication, cancel candidate and preserve logs/artifacts according to policy. After publication, follow approved yanking, rollback, or forward-fix procedure; do not rewrite public history or silently replace artifacts.

## Completion criteria

Release scope and artifact are traceable; notes and known issues are accurate; required evidence and approvals are recorded; publication verification and operational handoff are complete or explicitly blocked.

## Final report format

Use [workflow-final-report.md](../templates/workflow-final-report.md). Include release ID/version, revision/artifact identity, gate evidence, approval, publication status, known issues, and follow-up.
