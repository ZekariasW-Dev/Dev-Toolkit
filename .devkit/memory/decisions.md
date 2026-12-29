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
