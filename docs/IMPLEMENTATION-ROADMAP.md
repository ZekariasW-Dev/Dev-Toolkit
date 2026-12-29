# Dev Toolkit V10 — Implementation Roadmap

## Status

This is a proposed, approval-gated roadmap. Only Phase 1 repository inspection and architecture planning is in scope now. No toolkit runtime, installer, adapters, or modules are implemented by this document. Do not begin Phase 2 until the user approves the Phase 1 deliverables.

## Delivery principles

- Establish contracts and safety boundaries before accumulating content.
- Prove one end-to-end path with Copilot before scaling adapters or module count.
- Keep the canonical core agent- and stack-agnostic; treat adapters as projections.
- Test install/update/remove behavior in disposable fixtures on every supported OS.
- Require evidence-backed dispositions for prior-version concepts; do not guess at missing legacy behavior.
- Ship narrow, validated increments rather than a large untested toolkit bundle.

## Phases and exit gates

### Phase 1 — Repository inspection and architecture planning (current)

**Scope:** inspect the repository; document architecture, roadmap, adapter compatibility, and installer design.

**Evidence:** repository has no commits or tracked files. Prior V1–V10 materials are unavailable.

**Exit gate:** four documents reviewed and approved; owner acknowledges evidence gaps and confirms Phase 2 scope.

### Phase 2 — Requirements and legacy discovery

**Deliverables:**
- Source-backed V1–V10 inventory with provenance and owner for each useful capability.
- Decisions for open questions in the master architecture.
- Acceptance criteria, threat model, supported OS/agent version matrix, and release/support policy.
- Prioritized first release boundary and explicitly deferred features.

**Exit gate:** legacy concepts have reviewed dispositions; unresolved risks have owners and accepted mitigations; requirements are testable.

### Phase 3 — Core contracts and repository foundation

**Deliverables:**
- Canonical module, project-profile, capability, policy, and managed-file schemas.
- Versioning and compatibility rules, validation commands, contribution/review policy, and fixture layout.
- Minimal security governance model and provenance requirements.

**Exit gate:** schemas validate representative modules; contract tests reject invalid dependencies, unknown required capabilities, and policy weakening.

### Phase 4 — Installer vertical slice

**Deliverables:**
- Cross-platform preview/install/status/validate/update/remove flow for a local toolkit source.
- Explicit managed-file ownership, conflict handling, transaction/rollback behavior, and machine-readable result output.
- Disposable-project tests for supported OS/path cases.

**Exit gate:** idempotency, interruption recovery, preservation of unmanaged edits, and safe removal are verified before public distribution.

### Phase 5 — GitHub Copilot first adapter

**Deliverables:**
- Capability mapping and versioned adapter contract.
- Small, reviewed projection of canonical instructions, skills/workflows, specialist roles, and quality/security controls to Copilot-supported mechanisms.
- Compatibility fixtures and clear unsupported-feature diagnostics.

**Exit gate:** supported Copilot version(s) pass adapter conformance tests; generated output is reviewable and does not claim unsupported behavior.

### Phase 6 — Minimum reusable toolkit release

**Deliverables:**
- A small set of validated, stack-neutral lifecycle workflows and modules.
- Project-profile onboarding and commands/checks supplied by the target repository.
- Security governance and quality-gate defaults, documentation, release packaging, and upgrade guidance.

**Exit gate:** clean install, upgrade, removal, and example-project validation pass; maintainers can trace each behavior to a contract and owner.

### Phase 7 — Additional adapters

**Candidates:** Claude Code, Kiro, Codex, Cursor, Windsurf, Roo Code, Cline, and OpenCode.

Add one adapter at a time after a product-specific capability and version review. Use the same conformance suite; do not mark an adapter supported solely because files can be written.

**Exit gate per adapter:** documented supported versions and capabilities, fixtures, compatibility limitations, and maintained validation process.

### Phase 8 — Operational maturity

**Potential deliverables:** signed/reproducible releases, controlled remote module registry, migration tooling, deprecation policy, release automation, support matrix automation, and opt-in integrations.

**Exit gate:** each operational feature has a threat assessment, owner, support burden, and measurable value. Network services and telemetry remain opt-in unless explicitly approved.

## Workstreams and dependencies

| Workstream | Depends on | Completion evidence |
|---|---|---|
| Legacy inventory and provenance | Phase 2 sources and owners | Reviewed mapping with disposition and rationale |
| Core schema and module contracts | Phase 2 requirements | Schema fixtures and negative contract tests |
| Security governance | Threat model and policy owners | Controls, approval matrix, exception tests |
| Installer | Managed-file contract, OS support decision | Cross-platform lifecycle test results |
| Copilot adapter | Capability registry and product-version target | Adapter conformance report |
| Module catalog | Core contracts and verified legacy inventory | Independently validated, versioned modules |
| Future adapters | Stable core, product-specific research | Per-agent compatibility declaration and tests |

No workstream should require a named programming stack in consuming projects. The installer implementation itself may use a chosen implementation language; that decision is separate from the toolkit's stack-agnostic contract.

## Suggested release strategy

- Start with a private alpha and a deliberately small set of modules.
- Pin toolkit/module versions in installed project metadata; make updates explicit and previewable.
- Publish compatibility claims only for tested product and OS versions.
- Use semantic versioning for public schemas/modules after compatibility policy is agreed.
- Deprecate with migration notes and a supported window; do not silently change security policy or generated behavior.

## Risks and decision gates

- **Missing history:** Phase 2 must obtain legacy sources; otherwise preservation cannot be validated.
- **Agent capability mismatch:** adapter support is capability-specific, not a single binary compatible/incompatible label.
- **Installer runtime:** select only after OS, offline, package, signing, and distribution requirements are agreed.
- **Policy authority:** define who may approve exceptions and which controls remain non-overridable.
- **Scope growth:** module catalog breadth and future adapters must not delay a safe working vertical slice.
- **Maintenance load:** every claimed adapter/version combination implies ongoing compatibility testing.

## Phase 2 approval checklist

- [ ] Approve the four Phase 1 documents as direction, or identify required revisions.
- [ ] Provide V1–V10 materials or name an owner/source of record.
- [ ] Confirm target operating systems, install scopes, offline expectations, and runtime constraints.
- [ ] Confirm first-release Copilot product/version target and initial capability scope.
- [ ] Assign owners for security policy, release decisions, and adapter support.
- [ ] Authorize Phase 2 requirements and legacy discovery only.

Until approval is given, implementation work remains stopped at Phase 1.
