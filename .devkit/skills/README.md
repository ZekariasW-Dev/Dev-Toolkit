# Reusable Skills

## Contract

Each skill is a bounded, reusable procedure. It activates only when its trigger matches the task and the project's observed context supports it. Skills are agent-neutral content; adapters may project them only where product capability is verified.

The project profile and [project detection](../core/project-detection.md) are authoritative for stack, commands, and tooling. Examples are conditional illustrations, not requirements. Never install a stack or dependency merely to match an example.

Every skill declares purpose, triggers, context, inputs/outputs, steps, tools, acceptance, stops, security, an example, and evaluation cases. Follow [operating principles](../core/operating-principles.md), [task management](../core/task-management.md), [approval governance](../core/approval-governance.md), and [evidence management](../core/evidence-management.md).

## Skill catalog

| Skill | Definition |
|---|---|
| Project discovery | [project-discovery.md](./project-discovery.md) |
| Requirements engineering | [requirements-engineering.md](./requirements-engineering.md) |
| Specification writing | [specification-writing.md](./specification-writing.md) |
| Architecture design | [architecture-design.md](./architecture-design.md) |
| ADR creation | [adr-creation.md](./adr-creation.md) |
| Database modeling | [database-modeling.md](./database-modeling.md) |
| API design | [api-design.md](./api-design.md) |
| UI/UX implementation | [ui-ux-implementation.md](./ui-ux-implementation.md) |
| Frontend engineering | [frontend-engineering.md](./frontend-engineering.md) |
| Backend engineering | [backend-engineering.md](./backend-engineering.md) |
| Mobile engineering | [mobile-engineering.md](./mobile-engineering.md) |
| Authentication and authorization | [authentication-authorization.md](./authentication-authorization.md) |
| Payment integration | [payment-integration.md](./payment-integration.md) |
| AI feature development | [ai-feature-development.md](./ai-feature-development.md) |
| AI RAG engineering | [ai-rag-engineering.md](./ai-rag-engineering.md) |
| AI agents and MCP | [ai-agent-mcp.md](./ai-agent-mcp.md) |
| AI evaluation | [ai-evaluation.md](./ai-evaluation.md) |
| AI model adaptation | [ai-model-adaptation.md](./ai-model-adaptation.md) |
| Security threat modeling | [security-threat-modeling.md](./security-threat-modeling.md) |
| Automated testing | [automated-testing.md](./automated-testing.md) |
| Debugging and repair | [debugging-repair.md](./debugging-repair.md) |
| Code review | [code-review.md](./code-review.md) |
| Performance optimization | [performance-optimization.md](./performance-optimization.md) |
| CI/CD | [ci-cd.md](./ci-cd.md) |
| Deployment | [deployment.md](./deployment.md) |
| Production readiness | [production-readiness.md](./production-readiness.md) |
| Maintenance and incident response | [maintenance-incident-response.md](./maintenance-incident-response.md) |

## Activation and composition

Select the smallest applicable skill set. Compose skills only when their outputs/dependencies align; for example, requirements can precede specification, and API/database design can precede implementation. Missing prerequisites block dependent procedures. An unverified or unavailable skill capability is reported, not silently simulated.
