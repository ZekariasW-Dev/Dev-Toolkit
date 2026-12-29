# Dev Toolkit V10 — Master Architecture

## Status and scope

**Status:** Phase 1 architecture proposal; approval required before implementation.

Dev Toolkit V10 is a reusable engineering operating system for software repositories, not an example application, course, or prompt library. It supplies composable engineering practices and agent integrations that can be installed into many projects. The toolkit must remain agent-agnostic and stack-agnostic; GitHub Copilot is the first adapter, not the architecture itself.

This document defines the proposed boundaries, contracts, governance, and target repository shape. It does not implement the toolkit or installer.

## Repository inspection and evidence

The inspected repository has no commits, tracked files, or existing documentation. No V1–V10 source, specifications, or prior design decisions were available. Consequently, this proposal cannot verify or faithfully migrate the internal behavior of Spec Kit, Mini SWE Agent, Project Aegis, GodMode, ECC, or VibeRaven. Their inclusion is a requirement, and their concepts are represented below as provisional capability mappings pending source material and owner validation.

## Goals and non-goals

### Goals

- Reuse a coherent engineering system across multiple repositories, languages, frameworks, and agent products.
- Separate canonical toolkit capabilities from agent-specific packaging and project-specific configuration.
- Make installation and updates repeatable, inspectable, idempotent, and safe to reverse.
- Provide modular skills, workflows, specialist roles, templates, quality gates, and security governance.
- Keep human review and repository policy in control of consequential actions.
- Make optional integrations degrade cleanly when an agent or project does not support a capability.

### Non-goals

- Deliver a particular application stack or prescribe a language/framework.
- Teach beginner programming or provide an educational roadmap.
- Become a generic collection of copy-and-paste prompts.
- Promise identical agent behavior across products with different runtimes and extension models.
- Automatically overwrite project-owned configuration or bypass project policy.

## Architectural principles

1. **Canonical core, replaceable adapters.** Capability definitions and policy live independently of vendor-specific files.
2. **Portable by default.** Core content is text-based and uses explicit interfaces; optional platform features are declared as capabilities.
3. **Project ownership is explicit.** Installation distinguishes toolkit-managed files from user-owned files and requires a conflict policy.
4. **Composable, not monolithic.** Modules declare inputs, outputs, dependencies, supported capabilities, and risk level.
5. **Secure defaults.** Least privilege, human authorization for high-impact actions, secret non-disclosure, and auditable changes are baseline requirements.
6. **Observable and testable.** Modules and adapters have conformance checks, fixtures, and documented limitations.
7. **No silent degradation.** Missing capabilities are reported; workflows do not pretend unsupported operations succeeded.
8. **Versioned contracts.** Core schemas and adapter contracts evolve with compatibility and migration guidance.

## Conceptual architecture

```text
Project repository
  ├─ Project profile (stack, commands, conventions, policy overrides)
  ├─ Installed toolkit manifest and selected modules
  └─ Adapter projection (agent-native files and supported integrations)
             ▲
             │ install / update / validate / remove
Toolkit installer and manifest engine
             ▲
             │ resolve modules, check contracts and capabilities
Canonical toolkit
  ├─ Core contracts, policy, and shared context
  ├─ Skills and reusable procedures
  ├─ Workflows and lifecycle orchestration
  ├─ Specialist-agent definitions
  ├─ Templates and project profiles
  ├─ Quality gates and validation fixtures
  └─ Adapter specifications and compatibility data
             ▲
             │ capability mapping
Agent adapters: Copilot first; Claude Code, Kiro, Codex, Cursor,
Windsurf, Roo Code, Cline, and OpenCode as future targets
```

The diagram describes responsibility boundaries, not a required runtime or directory layout. An agent adapter translates canonical declarations into the mechanisms a specific product actually supports. It must not redefine canonical policy.

## Layers and responsibilities

### 1. Canonical core

Owns stable vocabulary and contracts: module metadata, capability identifiers, workflow/skill references, policy levels, provenance, and versioning. It should contain no assumptions about a particular agent's command syntax or a project's programming language.

### 2. Modules

Modules are independently selectable units. Proposed module classes:

- **Skills:** bounded, reusable procedures with prerequisites, steps, expected outputs, and failure handling.
- **Workflows:** multi-step lifecycle orchestration, such as feature delivery, bug resolution, review, release preparation, and incident response.
- **Specialist agents:** role definitions with a bounded remit, required context, allowed tools/capabilities, handoff format, and escalation conditions.
- **Templates:** project artifacts or structured starting points, parameterized and clearly labeled as generated or user-owned.
- **Quality gates:** verifiable checks attached to workflow transitions, with evidence and explicit pass/fail/waiver semantics.
- **Security governance:** policy, risk classification, secret handling, tool/action constraints, review requirements, and exception recording.

Modules declare stable IDs, versions, dependencies, supported capability requirements, inputs/outputs, risk level, and applicable license/provenance metadata. Avoid hidden module coupling and implicit global instructions.

### 3. Project profile

The project profile describes repository-specific facts without turning the toolkit into a stack template: languages and frameworks in use, repository layout, build/test/lint commands, conventions, deployment constraints, and local policy. Values may be discovered, supplied by maintainers, or confirmed during setup. Inferred values must be distinguishable from explicitly approved values.

### 4. Adapter

An adapter maps core concepts to an agent's supported configuration, instruction, skill, workflow, tool, and lifecycle mechanisms. It declares its supported capability set and version range. Adapters may emit native files, references, or a limited projection; unsupported constructs must be surfaced, not silently approximated.

### 5. Installer and lifecycle

The installer selects modules and adapters, resolves dependencies, writes only declared managed targets, records a manifest, validates the result, and supports update, status, and safe removal. Its design is specified in [INSTALLER-DESIGN.md](./INSTALLER-DESIGN.md).

## Cross-cutting contracts

- **Module manifest:** identity, semantic version, schema version, dependencies, capabilities, targets, risk, provenance, and integrity metadata.
- **Capability registry:** stable IDs, definitions, required/optional status, and adapter mappings.
- **Project profile schema:** versioned project facts and command declarations, with source/confidence and owner confirmation where needed.
- **Policy model:** baseline rules plus explicit project overrides; no adapter can weaken a mandatory baseline.
- **Managed-file manifest:** path, owner/module, content digest, installed version, and conflict/merge status. Do not store secrets.
- **Quality-gate result:** gate ID, command/check, exit outcome, evidence location, timestamp, and waiver identity/reason where applicable.
- **Compatibility declaration:** tested agent/product versions, operating systems, supported capabilities, known constraints, and validation date.

Schema format and serialization remain implementation decisions. Contracts should be machine-readable where that improves validation and human-readable where maintainers need to review policy.

## Security governance baseline

- Treat repository content, issue text, tool output, and generated artifacts as potentially untrusted input.
- Do not request, print, persist, or commit credentials; use the host's approved secret mechanisms.
- Scope tool permissions to the task and require explicit authorization for destructive, externally visible, privileged, or production-impacting actions.
- Never infer approval from agent identity, a successful command, or an installation default.
- Preserve human review for policy exceptions and security-sensitive changes.
- Keep security checks actionable: state the evidence, severity, owner/action, and whether a gate blocks progression.
- Record provenance for imported modules and pin or verify content before installing it.
- Make policy and adapter output reviewable before enabling automation.

Specific threat model, policy severity taxonomy, and approval matrix require owner decisions during implementation planning.

## Provisional legacy concept mapping

This mapping is intentionally provisional because the repository contains no legacy artifacts.

| Required concept | Candidate capability area | Validation needed before migration |
|---|---|---|
| Spec Kit | Specification lifecycle, requirements and design artifacts, implementation planning, traceability | Identify source version, commands/templates, ownership, and which behaviors are essential |
| Mini SWE Agent | Bounded task execution loop, repository context, tool/action limits, verification and handoff | Determine runtime assumptions, safety controls, supported tools, and whether this is a module or adapter |
| Project Aegis | Security governance, threat/risk analysis, policy gates, security review evidence | Obtain policy sources, control mappings, severity and exception rules |
| GodMode | High-capability orchestration or specialist coordination, subject to strict permissions | Define exact meaning, approval gates, scope, and safeguards; do not assume broad autonomy |
| ECC | Unknown from available evidence; reserve a traceability entry and do not expand the acronym speculatively | Provide canonical name, source, owner, and required behaviors |
| VibeRaven | Unknown from available evidence; reserve a traceability entry and do not assign an invented function | Provide canonical name, source, owner, and required behaviors |

Preservation means retaining validated useful capabilities and provenance, not copying every historical file or unsafe behavior. Each legacy item needs an evidence-backed disposition: adopt, adapt, replace, defer, or retire with rationale and owner approval.

## Proposed repository organization

This is a target proposal, not a claim about existing files:

```text
docs/                 Architecture, compatibility, security, operations
core/                 Canonical contracts, schemas, capability registry
modules/
  skills/
  workflows/
  agents/
  templates/
  quality-gates/
  security/
adapters/
  copilot/
  <future-agent>/
installer/             Cross-platform install/update/validate/remove
profiles/              Reusable project-profile examples and schema fixtures
tests/                 Contract, adapter, installer, and end-to-end fixtures
```

The implementation should settle on one canonical module packaging layout before creating a large content catalog. Avoid duplicate authoritative copies of policy or workflows inside adapter folders.

## Open decisions and missing requirements

1. Supply the actual V1–V10 source/materials and a maintainer-approved legacy capability inventory.
2. Define target host operating systems, supported shells, offline behavior, and whether installation requires a language runtime.
3. Choose installer implementation and distribution model (source script, signed binaries, package manager, or combination).
4. Define minimum supported versions and validation expectations for each agent product.
5. Decide supported installation scopes: current repository only, user profile, or both; define precedence.
6. Set policy ownership, mandatory vs overridable controls, approval roles, and waiver expiration.
7. Decide whether workflows are descriptive instructions, executable orchestration, or both, and what execution boundary applies.
8. Define the support and release policy for modules, schemas, and adapters.
9. Choose telemetry posture; default proposal is no telemetry and no network requirement for local installation.
10. Define project-profile discovery behavior and consent before reading or writing beyond the repository.

## Principal technical risks

- Agent products change file conventions and APIs independently; adapter drift can invalidate generated configuration.
- The least-common-denominator core may become too weak, while vendor-specific extensions risk fragmentation.
- Some products may not expose an equivalent to skills, specialist agents, tool controls, hooks, or workflow execution.
- Cross-platform path, permissions, symlink, encoding, shell, and atomic-write behavior complicate installer reliability.
- Merging generated content into user-owned files can lose local edits or create ambiguous precedence.
- A growing module graph can introduce dependency cycles, incompatible versions, or policy duplication.
- Legacy concepts may contain undocumented assumptions or conflict with safer, reviewable operation.
- Quality gates can give false confidence if checks are advisory, non-deterministic, or not actually run.
- Remote module sources and automated updates create supply-chain and provenance risks.

## Acceptance criteria for the architecture

- A core module can be described and validated without naming an agent or technology stack.
- An adapter reports supported and unsupported capabilities explicitly.
- Project-specific configuration is separate from canonical modules and has a clear ownership model.
- Installation can be previewed, validated, updated, and safely removed without overwriting unowned content.
- Security-sensitive actions and policy exceptions have explicit authorization and evidence semantics.
- Each required legacy concept has a source-backed disposition before its implementation is considered complete.
