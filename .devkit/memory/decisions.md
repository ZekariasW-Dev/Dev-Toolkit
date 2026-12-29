# Decisions

## Status

Status: `draft`

This log records approved or implementation-era decisions with scope and traceability.

## DEC-2026-12-29-001

**Title:** Universal core is agent-independent
**Status:** confirmed
**Evidence:** MASTER-ARCHITECTURE.md architectural principles and current repository request
**Decision:** Canonical core files must not name or require a specific agent product. Adapter registration and content remain outside the universal core.
**Consequences:** The agent registry begins with no entries and future adapters must be explicitly registered and validated.

## DEC-2026-12-29-002

**Title:** Universal core is stack-independent
**Status:** confirmed
**Evidence:** MASTER-ARCHITECTURE.md goals/non-goals and project-detection requirement
**Decision:** The core uses evidence-based detection hints and project-confirmed commands. It must not force a language, framework, database, or deployment target.
**Consequences:** Project build/test/lint/deploy commands remain `null` until independently established.

## DEC-2026-12-29-003

**Title:** Legacy concepts remain provisional
**Status:** confirmed
**Evidence:** MASTER-ARCHITECTURE.md repository inspection evidence
**Decision:** Spec Kit, Mini SWE Agent, Project Aegis, GodMode, ECC, and VibeRaven are not considered preserved until source or owner-reviewed dispositions exist.
**Consequences:** Phase 2 does not invent legacy behavior or claim migration completeness.

## DEC-2026-12-29-004

**Title:** Secrets and production actions require explicit safeguards
**Status:** confirmed
**Evidence:** MASTER-ARCHITECTURE.md security baseline and approval governance requirements
**Decision:** Core permissions default to no network, no secret access, no production access, and no destructive writes. Named or task-specific approval is required for high-risk work.
**Consequences:** Future adapters cannot weaken these defaults.

## DEC-2026-12-29-005

**Title:** Phase 2 creates core contracts, not the installer or adapter implementations
**Status:** confirmed
**Evidence:** IMPLEMENTATION-ROADMAP.md Phase 2 scope and Phase 3 boundary
**Decision:** This implementation stops after the universal core, configuration, memory, and validation work.
**Consequences:** Do not begin core-module packaging, installer code, or agent projection work.

## DEC-2026-12-29-006

**Title:** Specialist roles are platform-neutral and orchestration-owned
**Status:** confirmed
**Evidence:** Phase 3 requirements and `execution-engine.md`
**Decision:** Define specialists as reusable logical roles. One orchestrator owns each task, one integrator owns each parallel integration, and sequential execution is mandatory when delegation is unavailable.
**Consequences:** Role definitions do not claim independent agent support or grant authority beyond the core permission and approval policies.

## DEC-2026-12-29-007

**Title:** Skills activate only for detected project context
**Status:** confirmed
**Evidence:** Phase 1 architecture, Phase 2 project detection, and Phase 3 requirements
**Decision:** Skills inspect project evidence and activate only applicable procedures; examples are conditional and never choose a stack on a project's behalf.
**Consequences:** Stack markers are detection hints, not required technologies or commands.

## DEC-2026-12-29-008

**Title:** Phase 3 catalogs logical roles and conditional skills
**Status:** confirmed
**Evidence:** Phase 3 user requirements; `.devkit/config/module-registry.yaml`; passing catalog contract tests
**Decision:** Publish 19 specialist roles and 23 reusable skills as independently addressable, stack-agnostic modules with explicit dependencies, capabilities, risk, and validation.
**Consequences:** Roles do not imply platform-level subagents; skills must use detected project evidence and the common core contracts.

## DEC-2026-12-29-009

**Title:** Lifecycle workflows compose existing core, role, and skill modules
**Status:** confirmed
**Evidence:** Phase 4 workflow catalog, module registry, shared report template, and passing workflow tests
**Decision:** Workflow files link to existing specialist roles and skills instead of duplicating their procedures. Workflow commands are resolved from project evidence, and consequential production actions remain explicitly human-approved.
**Consequences:** A workflow may mark a stage not applicable only with rationale; unsupported capabilities and unavailable checks must be reported rather than silently simulated.

## DEC-2026-12-29-010

**Title:** Installer uses a private TypeScript/Node.js CLI package
**Status:** confirmed
**Evidence:** Phase 6 implementation request, `package.json`, and `docs/INSTALLER-DESIGN.md`
**Decision:** Implement the installer in TypeScript on Node.js 20 or newer. Keep the CLI framework-free and bundle reusable toolkit assets in the package; local install/update does not require network access.
**Consequences:** The installer runtime choice does not impose a stack on consumer projects. Distribution, signing, licensing, and cross-platform certification remain separate release decisions.

## DEC-2026-12-29-011

**Title:** Do not distribute master-repository project memory
**Status:** confirmed
**Evidence:** `.devkit/memory/` contained master-repository facts and phase history; generic seeds are in `.devkit/templates/installation/` and are tested in `tests/installer/`.
**Decision:** Exclude master-repository memory from installation. Map only reusable project-context and decision templates into consumer `.devkit/memory/`.
**Consequences:** Consumer projects do not inherit stale or repository-specific claims; stack and decisions remain unconfirmed until discovered or owner-approved.
