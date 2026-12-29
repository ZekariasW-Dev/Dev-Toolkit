# Dev Toolkit V10 — Implementation Roadmap

## Status

This is the approval-gated roadmap. Phases 1–6 are implemented and repository-validated. The Copilot adapter's runtime compatibility remains unverified; the Phase 6 installer has only been executed/tested on Windows and is not production-certified. Phase 7 must wait for human approval.

## Delivery principles

- Establish contracts and safety boundaries before accumulating content.
- Establish the first documented adapter mapping with Copilot before scaling adapters or module count; distinguish documentation review from runtime integration evidence.
- Keep the canonical core agent- and stack-agnostic; treat adapters as projections.
- Test install/update/remove behavior in disposable fixtures on every supported OS.
- Require evidence-backed dispositions for prior-version concepts; do not guess at missing legacy behavior.
- Ship narrow, validated increments rather than a large untested toolkit bundle.
- Treat specialist roles as logical roles; use sequential execution when host delegation is unavailable.
- Generate workflow artifacts only when relevant, using project conventions and explicit human approval for consequential actions.

## Phases and exit gates

### Phase 1 — Repository inspection and architecture planning (complete)

**Scope:** inspect the repository; document architecture, roadmap, adapter compatibility, and installer design.

**Evidence:** repository has no commits or tracked files. Prior V1–V10 materials are unavailable.

**Exit gate:** four documents reviewed and approved; owner acknowledges evidence gaps and confirms Phase 2 scope. Met.

### Phase 2 — Universal core engine (complete)

**Deliverables:**
- Agent- and stack-independent operating principles, lifecycle execution, project detection, context/task management, approval governance, and evidence management.
- Portable YAML configuration, project memory, and explicit schema conventions.

**Exit gate:** core contracts and configuration exist with approval boundaries and validation rules. Met for the requested Phase 2 scope.

**Open dependency:** V1–V10 source material remains unavailable; no legacy behavior is claimed as preserved.

### Phase 3 — Specialist agents and reusable skills (complete)

**Deliverables:**
- Nineteen platform-neutral logical specialist roles with bounded inputs, procedures, outputs, validation, safety boundaries, approvals, and handoffs.
- Twenty-three stack-aware skills that select procedures from observed project context, with examples and evaluation cases.
- Explicit orchestration ownership, safe parallelism, integration, and sequential fallback rules.
- Module registry and tests/fixtures validating role/skill completeness, references, portability, and policy consistency.

**Exit gate:** all requested role and skill definitions pass repository-local contract checks; unsupported platform delegation and absent stack evidence do not imply support or mandate.

**Result:** 19 logical specialist roles and 23 reusable skills are registered, documented, and covered by the Phase 3 test suite. Contract tests and YAML/link/reference checks pass.

**Open dependency:** V1–V10 source material remains unavailable; no legacy behavior is claimed as preserved.

### Phase 4 — Complete software engineering workflows (complete)

**Deliverables:**
- Thirteen reusable lifecycle workflows covering greenfield and existing projects, features, defects, refactoring, architecture/security/code review, testing, deployment, release, incidents, and maintenance.
- References to existing logical roles and skills, shared report template, conditional project-aware commands, approval gates, failure/recovery, and completion contracts.
- Realistic fixtures and workflow contract tests.

**Exit gate:** all requested workflows have required sections; role/skill/template/gate references resolve; stack selection is evidence-based; production is human-gated; sequential fallback is explicit. Met for the requested Phase 4 scope.

**Result:** 13 workflow definitions, one shared final-report template, three scenario fixtures, and workflow tests added. Workflow validation and the combined catalog test suite pass.

**Open dependency:** V1–V10 source material remains unavailable; no legacy behavior is claimed as preserved.

### Phase 5 — GitHub Copilot first adapter

**Deliverables:**
- Copilot workspace instructions and conditional instructions using documented VS Code formats.
- User-selectable custom agent profiles, portable skill entrypoints, and Local-harness prompt files that refer to canonical V10 modules.
- Root shared `AGENTS.md`, adapter usage/limitations documentation, compatibility registry evidence, and static adapter conformance tests.

**Exit gate:** file formats, frontmatter, internal references, workflow/skill targets, conditional patterns, and safety claims pass static checks. Official documentation was reviewed on 2026-12-29. No Copilot runtime version is integration-tested; the adapter remains unverified for runtime compatibility. Prompts are Local-only and not Copilot Agent Mode slash commands.

**Result:** requested Copilot instructions, conditional instructions, custom agent profiles, skill entrypoints, Local prompt files, shared `AGENTS.md`, adapter documentation, registry mapping, and conformance tests are present. All 27 repository tests pass; runtime behavior remains untested and no support claim is made.

### Phase 6 — Reusable installer CLI

**Deliverables:**
- Private TypeScript/Node.js package (`devkit`) with `install`, `update`, `doctor`, and `uninstall`, local bundled/source assets, interactive/non-interactive confirmation, dry-run, and JSON output.
- SHA-256 ownership manifest, path/symlink safeguards, conflict detection, retained backups, transaction journal, and digest-checked rollback/recovery.
- GitHub Copilot adapter selection, read-only stack markers, manifest/config/reference/adapter/version diagnostics, and temporary-project integration tests.
- Package README, build configuration, test scripts, and updated installer design.

**Exit gate:** tested lifecycle behaviors preserve unowned/customized files, rollback/recovery is digest-gated, validation commands pass, and limitations/distribution risks are documented. Met for the requested Phase 6 implementation scope on Windows only; macOS/Linux runtime behavior and public release remain unverified.

**Result:** `npm test` passes the installer build and 18 isolated Node.js tests, including built CLI install/update/doctor/uninstall against temporary projects. The existing Python suite passes 27 tests. `npm pack --dry-run --json` succeeds and lists 149 package entries. No production-readiness or cross-OS certification claim is made. Package installation was completed from locally cached dependencies after the configured npm registry returned HTTP 403 for one optional type package; no additional runtime dependency was added for that type.

### Phase 7 — Minimum reusable toolkit release

**Deliverables:**
- A small set of validated, stack-neutral lifecycle workflows and modules.
- Project-profile onboarding and commands/checks supplied by the target repository.
- Security governance and quality-gate defaults, release packaging, and upgrade guidance.

**Exit gate:** clean install/update/removal and project validation pass; maintainers can trace behavior to a contract and owner.

### Phase 8 — Additional adapters

**Candidates:** Claude Code, Kiro, Codex, Cursor, Windsurf, Roo Code, Cline, and OpenCode.

Add one adapter at a time after a product-specific capability and version review. Use the same conformance suite; do not mark an adapter supported solely because files can be written.

**Exit gate per adapter:** documented supported versions and capabilities, fixtures, compatibility limitations, and maintained validation process.

### Phase 9 — Operational maturity

**Potential deliverables:** signed/reproducible releases, controlled remote module registry, migration tooling, deprecation policy, release automation, support matrix automation, and opt-in integrations.

**Exit gate:** each operational feature has a threat assessment, owner, support burden, and measurable value. Network services and telemetry remain opt-in unless explicitly approved.

## Workstreams and dependencies

| Workstream | Depends on | Completion evidence |
|---|---|---|
| Legacy inventory and provenance | Phase 2 sources and owners | Reviewed mapping with disposition and rationale |
| Core schema and module contracts | Phase 2 universal core | Schema fixtures and negative contract tests |
| Specialist roles and skills | Phase 2 core contracts | Catalog completeness, reference, stack-neutrality, and policy tests |
| Lifecycle workflows | Phase 2 core and Phase 3 modules | Workflow section, dependency, safety, and scenario tests |
| Security governance | Threat model and policy owners | Controls, approval matrix, exception tests |
| Copilot adapter | Capability registry and official format research | Static adapter conformance report; runtime status explicitly unverified |
| Installer | Managed-file contract, OS support decision | Windows lifecycle evidence complete; macOS/Linux runs and release approvals remain |
| Module catalog | Core contracts; legacy sources for claims of preservation | Independently validated, versioned modules with provenance |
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

## Phase 6 completion and Phase 7 approval

- [ ] Review and approve the Phase 5 Copilot adapter scope, documentation, limitations, and validation results.
- [ ] Review the installer conflict, backup, rollback, and retained-backup behavior.
- [ ] Confirm Node.js minimum, supported operating systems, package distribution, and signing/provenance approach.
- [ ] Run installer tests on supported macOS and Linux versions before claiming cross-platform certification.
- [ ] Provide V1–V10 materials or confirm legacy concepts remain deferred pending provenance.
- [ ] Authorize Phase 7 minimum reusable toolkit release scope.

Until approval is given, implementation work remains stopped after the Phase 6 exit gate.
