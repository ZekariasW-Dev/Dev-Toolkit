---
name: feature-development
description: Use to implement a scoped feature in an existing project with requirements, small verified increments, regression tests, and review.
---

# V10 Feature Development

1. Read [the canonical new-feature workflow](../../../.devkit/workflows/new-feature.md) and relevant canonical skills, starting with [requirements engineering](../../../.devkit/skills/requirements-engineering.md) and [automated testing](../../../.devkit/skills/automated-testing.md).
2. Inspect repository state, actual stack, affected modules, conventions, current behavior, dependencies, and declared validation commands.
3. Clarify acceptance, non-goals, assumptions, approval needs, task dependencies, and file ownership before edits.
4. Implement one small increment at a time; validate each increment and add focused regression/acceptance tests.
5. Review security and compatibility impacts, inspect the final diff, and report exact evidence and remaining gaps.

Activate additional canonical skills only when the detected project and feature make them relevant.
