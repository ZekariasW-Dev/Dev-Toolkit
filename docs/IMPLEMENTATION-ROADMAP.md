# Dev Toolkit V10 — Implementation Roadmap

## Status

This is the approval-gated roadmap. Phases 1–6 are implemented. The Phase 7 validation framework is implemented and its local checks pass, but npm advisory access, Copilot runtime integration, and remote cross-OS workflow evidence remain unverified. Phase 7 does not certify release readiness; the release-readiness result is **NOT_READY**.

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

### Phase 7 — Automated testing, security, and quality validation (implemented; evidence gaps remain)

**Deliverables:**
- Static structural, strict YAML/schema, catalog, workflow, Copilot adapter, reference, version, security-indicator, fixture, and CI validation.
- Isolated installer stack fixtures for Next.js/NestJS/PostgreSQL, React/Node/MongoDB, Django/PostgreSQL, Spring Boot, ASP.NET, and Laravel; only the currently implemented Copilot adapter is installed by these tests.
- Machine-readable JSON and human-readable Markdown validation reports, with explicit PASS/FAIL/WARNING/NOT TESTED states and redacted secret-pattern evidence.
- Pinned-action GitHub Actions validation jobs for Windows/macOS/Linux installer testing, quality checks, dependency audit, and a non-publishing release-readiness assessment.

**Local evidence (2026-12-29):** `npm test` passed (19 tests, including the build); `python -m unittest discover -s tests -v` passed (34 tests); `python -m py_compile scripts\\validate.py scripts\\validation_engine.py tests\\validation\\test_validation.py` passed; `python scripts\\validate.py --run-tests --audit --require-dynamic-checks` reported 21 PASS, 0 FAIL, 1 WARNING, and 3 NOT TESTED, exiting 2 because the configured npm advisory endpoint returned HTTP 403. The report is `docs/validation/phase-7.json` with `docs/validation/phase-7-summary.md`.

**Open evidence and limits:** the Copilot runtime was not integration-tested; the GitHub Actions workflow has not run, so macOS/Linux results are unverified; synthetic stack fixtures validate metadata detection and Copilot installation, not complete application builds; the local npm advisory query could not establish dependency exposure. Secret scanning is pattern-based and does not cover history or binaries. No release-ready claim is made.

**Exit gate:** framework and fixtures exist; local tests pass; the machine-readable report honestly represents unresolved evidence; maintainers review the risks and authorize the next phase. Met for implementation and local validation only, not for release certification.

### Phase 8 — GitHub repository and professional release engineering (implemented; publication blocked)

**Deliverables:**
- Professional repository documentation, quick start, contribution/security/license guidance, changelog, and release-version metadata.
- Release, compatibility, troubleshooting, installation, package, checklist, and readiness reports.
- `test.yml`, `build.yml`, and non-publishing `release.yml` GitHub Actions workflows alongside validation CI.
- Explicit package/license/publication blockers and conservative support classifications.

**Exit gate:** repository presentation and package/release preparation are complete; hosted CI, dependency audit, Copilot runtime integration, license decision, package-name availability, and named publication approval remain.

### Phase 9 — Additional adapters

**Candidates:** Claude Code, Kiro, Codex, Cursor, Windsurf, Roo Code, Cline, and OpenCode.

Add one adapter at a time after a product-specific capability and version review. Use the same conformance suite; do not mark an adapter supported solely because files can be written.

**Exit gate per adapter:** documented supported versions and capabilities, fixtures, compatibility limitations, and maintained validation process.

### Phase 10 — Operational maturity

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

## Phase 8 release preparation and publication approval

- [x] Inspect actual repository phases and validation evidence.
- [x] Add professional repository documentation, release/version metadata, compatibility/release reports, and non-publishing workflows.
- [x] Pass local installer/build (19 tests), Python contract/validator (34 tests), static validation, and package build inspection.
- [ ] Obtain the owner license decision.
- [ ] Obtain successful dependency advisory evidence.
- [ ] Run the GitHub Actions Windows/macOS/Linux matrix.
- [ ] Validate Copilot runtime discovery and behavior.
- [ ] Confirm package name/organization availability and named publication authority.
- [ ] Review the NOT_READY release reports and approve any Phase 9 work.

Until approval is given, implementation work remains stopped after the Phase 8 release-preparation scope. No commit, push, tag, npm publication, GitHub release, or deployment was performed.
