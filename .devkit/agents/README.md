# Logical Specialist Roles

## Use

These are role definitions, not claims that a host supports independent subagents. A single runtime may perform a role sequentially. The [execution engine](../core/execution-engine.md) assigns one orchestrator per task and one integrator per parallel batch; roles never grant permissions or approvals.

The [module registry](../config/module-registry.yaml) lists role IDs and paths. Select only roles relevant to the task. Avoid routing a small task through every specialty.

## Shared role contract

Every role receives a bounded task, required inputs, applicable project context, dependencies, owner, risk, approval state, completion criteria, and permission scope. It must inspect the project rather than assume a stack, produce its declared deliverables, cite verification evidence, report blockers, and hand off without claiming another role's work.

Use the shared progress and handoff shapes in [task management](../core/task-management.md) and [context management](../core/context-management.md). Use [approval governance](../core/approval-governance.md) for all high-risk actions. A role is never its own human approver.

## Role catalog

| Role | Definition |
|---|---|
| Orchestrator | [orchestrator.md](./orchestrator.md) |
| Product Manager | [product-manager.md](./product-manager.md) |
| Business Analyst | [business-analyst.md](./business-analyst.md) |
| Software Architect | [software-architect.md](./software-architect.md) |
| Database Architect | [database-architect.md](./database-architect.md) |
| API Architect | [api-architect.md](./api-architect.md) |
| UI/UX Designer | [ui-ux-designer.md](./ui-ux-designer.md) |
| Frontend Engineer | [frontend-engineer.md](./frontend-engineer.md) |
| Backend Engineer | [backend-engineer.md](./backend-engineer.md) |
| Mobile Engineer | [mobile-engineer.md](./mobile-engineer.md) |
| AI Engineer | [ai-engineer.md](./ai-engineer.md) |
| Security Engineer | [security-engineer.md](./security-engineer.md) |
| QA Automation Engineer | [qa-automation-engineer.md](./qa-automation-engineer.md) |
| Debugging Engineer | [debugging-engineer.md](./debugging-engineer.md) |
| Code Reviewer | [code-reviewer.md](./code-reviewer.md) |
| Performance Engineer | [performance-engineer.md](./performance-engineer.md) |
| DevOps / Cloud Engineer | [devops-cloud-engineer.md](./devops-cloud-engineer.md) |
| Release Engineer | [release-engineer.md](./release-engineer.md) |
| Site Reliability / Operations Engineer | [sre-operations-engineer.md](./sre-operations-engineer.md) |

## Orchestration and safety

- Decompose complex work and declare dependencies before execution.
- Delegate only demonstrably independent tasks with disjoint file ownership and independent verification.
- If delegation is unavailable or independence is uncertain, execute sequentially.
- Assign one integrator, detect overlapping edits, and rerun affected gates after integration.
- Escalate ambiguous, high-risk, production, migration, security, and irreversible decisions to an authorized human.
- A failed, blocked, skipped, or unverified gate is never a pass.
