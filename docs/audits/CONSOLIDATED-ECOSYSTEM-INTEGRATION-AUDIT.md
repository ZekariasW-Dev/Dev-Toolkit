# Consolidated Ecosystem Integration Audit

## Audit scope

Date: 2027-01-01

This document consolidates ecosystem candidates considered for Dev Toolkit V10:

- VoltAgent Awesome Agent Skills
- Vercel OSS Vibe Coding Platform
- Taste Skill
- MUKE-coder VibeKit
- Datawhale Easy-Vibe
- Antigravity / Agentic Awesome Skills
- Project Aegis
- VibeRaven
- ECC (Everything Claude Code)
- GodMode
- Spec Kit
- mini-SWE-agent
- MotionSites
- Uiverse Galaxy
- GetLayers
- Aceternity UI
- ThreeUI
- gluestack

It preserves the V1-V10 repository baseline and prior phase decisions. It does not replace the canonical V10 core or imply implementation status.

No project file or dependency was changed for this audit.

## V1-V10 baseline

Existing V10 capabilities are the authoritative baseline:

- 19 logical specialist roles
- 27 canonical skills
- 13 lifecycle workflows
- canonical core contracts and evidence management
- GitHub Copilot first-adapter content
- cross-platform installer CLI
- 20/20 Node installer tests
- 34/34 Python contract tests from the last local evidence run
- static validation and machine-readable/human-readable reports
- optional AI RAG, agent/MCP, evaluation, and model-adaptation capabilities

- mini-SWE-agent is tracked as a V6-era evolution candidate and as an optional
  issue-resolution engine in this updated v2 audit; no dedicated upstream
  implementation or V10 integration artifact is established.
- MotionSites is tracked as an optional external design-reference and
  prompt/provider candidate. It is not a V10 design system, not an application
  owner, and not a substitute for V10 UI/UX, frontend, QA or accessibility rules.
- Uiverse Galaxy is tracked as an optional UI component discovery/adaptation
  source. It is not a V10 component runtime, framework, package or design
  system and no bulk import is approved.
- GetLayers is tracked as an optional premium design-provider candidate.
  It is not a V10 design engine, paid-content library or production publisher;
  no subscription, MCP credential, source download or Studio generation is
  approved.
- Aceternity UI is tracked as an optional React/shadcn component provider.
  It is not a V10 runtime, a framework-neutral design system or a substitute
  for project components. No registry merge, CLI install or MCP setup is
  approved by this audit.
- ThreeUI is tracked as an optional 3D/WebGL design-provider candidate.
  Community code/package evidence is distinct from authenticated Pro source,
  CLI and MCP access. No npm package install, Pro entitlement, source download
  or runtime integration is approved.
- gluestack is tracked as an optional mobile screen/design/provider candidate.
  It combines gluestack-ui components, 335+ framework-oriented screen patterns,
  an MCP key service and Studio prototyping. No gluestack package, MCP key,
  paid screen or Studio export is approved.

Prior ecosystem work is not a license to replace these contracts:

- VoltAgent and linked skill sources were previously audited.
- Vercel Vibe Coding Platform was previously audited and a proposed module specification was created.
- Taste, VibeKit, Easy-Vibe, and Antigravity are consolidated here as existing or candidate ecosystem integrations.
- Project Aegis and VibeRaven are consolidated for deeper V8-era verification.
- ECC is consolidated as an existing V10 evolution candidate for deeper verification of agents, skills, hooks, memory, adapters and security.
- GodMode is consolidated as the primary V9 engineering-workflow inspiration and is verified separately from ECC and all earlier candidates.
- GitHub Spec Kit is consolidated as the V7 specification/process engine and is verified as a structured-process implementation, not a replacement for V10 orchestration.

## Executive decision

Recommended V10 posture:

1. **Reuse and adapt selected skills**, not repositories.
2. **Build a lightweight discovery adapter** for a curated license-verified manifest.
3. **Reference external catalogs** for discoverability, not runtime authority.
4. **Create a small curated bundle** only after per-skill license and source review.
5. **Exclude bulk imports**, duplicated V10 skills, GPL or incompatible skills, unlicensed repositories, and offensive/paid/hosted-only skills.

The preferred integration mechanism is canonical V10 Markdown plus a stable machine-readable skill manifest. It should not import 4,000+ upstream skills or vendor runtime configuration as a package.

mini-SWE-agent is a separate optional candidate: use it only as a bounded
issue-resolution executor under V10 orchestration, Aegis permissions and
independent QA. Do not make it mandatory, do not duplicate GodMode, and do not
use `LocalEnvironment` as a secure sandbox.

## Candidate 1 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Antigravity / Agentic Awesome Skills

### Provenance

- User URL: `https://github.com/sickn33/antigravity-awesome-skills`
- Repository redirects to:
  [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills)
- Reviewed commit: `ff9ee31534b09bedf3cfdfa13ccba944352bf74e`
- README version observed: `V23.7.0`
- Catalog observed: `4,028+` skills
- Repository license:
  - original code/tooling: MIT;
  - original documentation/non-code: CC BY 4.0;
  - third-party terms remain skill-specific.

This repository was already treated as a V4 evolution candidate. It is now verified deeper, not treated as a new independent integration candidate.

### Catalog and metadata

The repository provides:

- `CATALOG.md`;
- `skills_index.json`;
- `data/skills_index.json`;
- stable skills manifest v1 schema;
- role and bundle/workflow metadata;
- source and attribution ledger;
- local/AAS Core discovery;
- a CLI and optional MCP interface.

The catalog is useful for discovery, but it is not authoritative. A catalog entry is not evidence that a skill:

- is correctly implemented;
- has a valid license;
- matches V10 risk policy;
- works with a supported host;
- has no hidden dependencies or network calls;
- is safe to install.

### SKILL.md compatibility

Many entries use `SKILL.md` frontmatter and Markdown procedures. Reusable high-quality entries can be adapted to V10's canonical skill contract.

Compatibility:

- GitHub Copilot: the repository claims `github-copilot` host support.
- Claude Code: supported in repository metadata.
- Codex: supported in repository metadata.
- Cursor: supported in repository metadata.
- Antigravity: supported in repository metadata.
- OpenCode: repository/README compatibility evidence exists.
- Kiro: repository material has a dedicated Kiro integration section.

Runtime support for the current VS Code/Copilot environment remains unverified. Host-specific discovery does not establish enforcement or subagent behavior.

### Role bundles and plugins

The upstream README lists specialized plugins, including:

- Agent & MCP Builder;
- Security Engineer;
- Secure App Builder;
- QA & Test Automation;
- DevOps & Cloud;
- Observability & Incident Response;
- Backend & API Platform;
- AI Product & Evaluation Ops;
- Data Engineering Platform;
- Privacy & Compliance Engineering.

These are useful as a role taxonomy and bundle catalog. V10 should not copy all plugin packages or vendor-specific install scripts.

### AAS Core and installer

AAS Core provides:

- local catalog discovery;
- agent-owned selection;
- stack validation;
- plan preview;
- stable manifest validation;
- release-pinned installation;
- update preview/approval.

The repository states:

- apply/recovery remain experimental;
- npm publication of `aas_core` is disabled;
- automatic checks are off by default;
- updates require approval;
- technical manifest maximum: 128 skills.

This behavior is useful for a reference design, not for direct copying. V10's installer should keep its own manifest, ownership, backup, conflict, rollback, and uninstallation rules.

### Selected skill candidates

The following upstream skill classes are materially relevant to V10:

| Skill | License | Existing V10 overlap | Recommendation |
|---|---|---|---|
| `rag-observability-evals` | MIT | AI RAG, AI Evaluation | Adapt a provider-neutral RAG evaluation procedure |
| `ai-prompt-regression-testing` | CC BY 4.0 | AI Evaluation | Adapt with attribution; require fixed datasets and judge limitations |
| `llm-evaluation` | MIT | AI Evaluation | Adapt concise metrics and baseline procedure |
| `multi-agent-patterns` | MIT | AI Agent/MCP, task orchestration | Adapt coordination patterns; do not copy framework-specific assumptions |
| `multi-agent-task-orchestrator` | CC BY 4.0 | Execution engine | Reference as a bundle pattern; do not duplicate V10 ownership rules |
| `review-multi-agent-orchestration` | CC BY 4.0 | Code review, execution engine | Adapt review criteria with attribution |
| `mcp-dependency-drift-audit` | MIT | MCP/AI security | Curate as a static MCP dependency-review skill |
| `llm-app-security` | MIT | Security, AI | Adapt OWASP-style controls and tenant isolation |
| `gha-security-review` | Apache-2.0 | Security audit, CI/CD | Curate an evidence-bound GitHub Actions review skill |
| `property-based-testing` | CC BY 4.0 | Automated Testing | Adapt concepts and attribution |
| `python-testing-patterns` | MIT | Automated Testing | Adapt conditional Python patterns |
| `testing-qa` | MIT | Testing workflow | Do not duplicate; use only missing QA orchestration detail |
| `postgresql` | MIT | Database Modeling | Adapt PostgreSQL-specific operations |
| `docker-expert` | MIT | Deployment/DevOps | Adapt Docker safety and build procedure |
| `kubernetes-deployment` | MIT | Deployment/SRE | Adapt as provider-neutral Kubernetes operations with explicit approval |
| `vercel-deployment` | Apache-2.0 | Deployment | Reference only; upstream provider details require separate adapter work |
| `agent-memory-systems` | Apache-2.0 | Context management | Adapt tenant-scoped memory and retention rules |

Excluded for initial integration:

- `prompt-engineering`: GPL-3.0-only upstream license, requiring separate legal/compatibility review.
- offensive/red-team skills: include only with an authorized scope and explicit project policy.
- paid, hosted, account, wallet, social-publishing, media, or external-service skills.
- framework-specific agent fleets that duplicate V10 orchestration.
- any skill with `NOASSERTION`, missing license, unclear third-party terms, or no pinned source.

### Antigravity security review

Risks:

- many skills bundle scripts or hosted-service instructions;
- catalog size makes accidental bulk installation likely;
- third-party licenses vary substantially;
- source quality and maintenance vary;
- some skills include offensive or destructive capabilities;
- local MCP/discovery plugins can read project context or expose catalog services;
- updates can change instructions or dependencies;
- no skill-by-skill runtime validation is guaranteed.

Required controls:

- exact source commit/SHA;
- per-skill license and attribution;
- script/network/secret review;
- no automatic apply or update;
- canonical V10 policy precedence;
- narrow host projection;
- human approval for paid or external side effects;
- release pinning and rollback.

### Antigravity recommended action

Create a small V10 Antigravity/AAS discovery adapter that:

- reads a curated manifest;
- filters by category/risk/license;
- validates stable skill IDs;
- previews selected skills;
- pins source commit and license evidence;
- never imports or executes AAS Core apply/recovery by default.

Do not copy the full catalog or install an AAS plugin automatically.

### Deeper V4 verification update

The repository has been re-verified at source commit
`ff9ee31534b09bedf3cfdfa13ccba944352bf74e`. The original URL
`https://github.com/sickn33/antigravity-awesome-skills` redirects to
`https://github.com/sickn33/agentic-awesome-skills`. Repository and README metadata
describe the project as `Agentic Awesome Skills` / `AAS Core`, release `V23.7.0`, with
an observed catalog of 4,028+ skills.

This is a verification and deeper evaluation of the V4 candidate, not a new module
candidate. The V4 conclusion remains: discovery, a pinned manifest, and per-skill
adaptation are candidates; bulk import is excluded.

#### Metadata and loading verification

Verified discovery surfaces are:

- `CATALOG.md`;
- `skills_index.json`;
- `data/skills_index.json` as an exact compatibility mirror;
- `schemas/skills-index.v1.schema.json`;
- local AAS Core search/compare/read/compose/inspect tools;
- GitHub CLI direct skill preview/install support;
- GitHub Releases for source-pinned checkouts.

The upstream manifest contract identifies stable skill IDs, paths, categories,
descriptions, risk, source, and add date. It treats structural validity separately
from semantic fit, compatibility, operational safety, and safety to apply.

The repository's direct-host loading guidance is compatible with V10's lazy-loading
principle: read the manifest, resolve only requested skill IDs, read one `SKILL.md`
at a turn or bounded turn set, and validate paths below the configured skill root.

#### SKILL.md frontmatter findings

Selected skill files use a usable frontmatter shape with `name`, `description`,
`category`, `risk`, `source`, `license`, and optional source/license metadata.
Some entries also declare scripts, supporting files, tools, technology tags,
plugin targets, or hosted-service dependencies.

The V10 adapter should:

- retain only canonical V10 frontmatter and skills contracts;
- copy only a bounded procedure, not vendor runtime-specific orchestration;
- replace provider-specific setup with V10 approval and project-profile evidence;
- mark scripts/dependencies as separate review items;
- exclude an entry when exact license/provenance or source pin is absent.

#### Host adapter verification

| Host | Upstream evidence | V10 posture |
|---|---|---|
| GitHub Copilot / VS Code | AAS README lists GitHub Copilot; direct-host metadata and stable manifest support exist | Implement only as a thin discovery projection after real VS Code/Copilot runtime verification |
| Kiro CLI | Dedicated Kiro guide and `--kiro` installer documentation exist | Manual/configurable projection; not runtime-certified |
| Claude Code | Dedicated setup, plugins, local MCP, and direct installer paths exist | Manual/adapter projection; no automatic subagent claim |
| Codex | Dedicated setup, plugin, MCP, and direct installer paths exist | Manual/adapter projection; no automatic apply claim |
| Cursor | Dedicated setup/direct installer and MCP references exist | Manual/adapter projection; no runtime integration claim |
| Antigravity | README and direct `--agent antigravity...`/install options exist | Unverified until a real host test |
| OpenCode | README compatibility and direct skill-directory guidance exist | Manual/adapter projection; no runtime integration claim |

The upstream AAS Core is read-only for catalog and stack composition. Apply and
recovery remain explicitly experimental. V10 must not treat AAS Core as the installer
or as authority over V10 approval, backups, ownership, or rollback.

#### Role bundles and plugins

The upstream catalog provides role-oriented plugin packs, including Agent & MCP Builder,
Security Engineer, Secure App Builder, QA & Test Automation, DevOps & Cloud,
Observability & Incident Response, Backend & API Platform, AI Product & Evaluation Ops,
and Data Engineering Platform.

These are useful discovery taxonomy but should not be copied as large plugin bundles.
V10 already has 19 specialist roles and 27 canonical skills. AAS packs can inform
missing edge criteria and future module selection, not replace V10 roles.

#### Deeper selected-skill verification

| Skill | License at source entry | V10 overlap | Deep evaluation |
|---|---|---|---|
| `rag-observability-evals` | MIT | RAG, AI Evaluation | Valuable groundedness, retrieval, hallucination, cost, and latency concepts. It requires OpenTelemetry, Ragas/Judge tools and external model calls; use as provider-neutral guidance, not bundled runtime code |
| `llm-evaluation` | MIT | AI Evaluation | Useful metrics and baseline structure; adapt to V10 evidence thresholds and no-secret fixtures |
| `ai-prompt-regression-testing` | CC BY 4.0 | AI Evaluation | Useful fixed-case regression format. Requires attribution and an approved, immutable evaluation set |
| `multi-agent-patterns` | MIT | Agent orchestration | Useful context-isolation and consensus analysis, but code/role patterns must align with V10 one-orchestrator/disjoint ownership rules |
| `mcp-dependency-drift-audit` | MIT | MCP/AI security | Useful static-only dependency drift audit. It is not a complete MCP security or runtime trust audit |
| `llm-app-security` | MIT | AI security/privacy | Useful OWASP/tenant isolation/prompt injection mapping. Regex moderation is advisory, not an authorization boundary |
| `gha-security-review` | Apache-2.0 | Security/CI/CD | Strong source for GitHub Actions exploit tracing and minimized PoCs. Adapt to V10 read-only validation and active test authorization |
| `property-based-testing` | CC BY 4.0 | Automated Testing | Useful invariant and shrinking methods. Adapt with attribution; no generated test dependency is added |
| `python-testing-patterns` | MIT | Automated Testing | Reusable Python pytest fixture/mock guidance; no new dependency by default |
| `testing-qa` | MIT | Testing workflow | Mostly overlaps V10 testing workflow; do not duplicate as a canonical V10 skill |
| `postgresql` | MIT | Database Modeling | Useful PostgreSQL-specific operations; keep provider-neutral core and optional provider procedure |
| `agent-memory-systems` | Apache-2.0 | Context management | Useful tenant isolation and memory retention concepts; adapt with V10 memory precedence and secret rules |
| `docker-expert` | MIT | Deployment/DevOps | Useful optional Docker procedure; no runtime install or privileged command by default |
| `kubernetes-deployment` | MIT | Deployment/SRE | Useful optional Kubernetes procedure; requires separate approval and environment evidence |
| `vercel-deployment` | Apache-2.0 | Deployment | Useful provider reference only; V10 deployment workflow and named approval remain authoritative |

The license field for a skill is not sufficient. Every proposed skill requires
inspection of its `SKILL.md`, supporting files, scripts, upstream source credit,
and any nested license/NOTICE file before reuse.

#### Risk and duplication conclusions

Relevant duplicate levels:

- direct duplicates: testing workflow summaries, generic prompt engineering, and broad
  multi-agent orchestration;
- overlapping complements: RAG observability, MCP drift audit, LLM security, AI evaluation,
  property testing, GHA security review;
- V10 improvements: no single upstream skill should weaken approval, evidence,
  tenant isolation, rollback, or host portability.

Unsuitable initial imports:

- offensive/reconnaissance skills without an explicit authorized security scope;
- paid or hosted-only product skills;
- skills that publish, call, buy, or send data automatically;
- GPL-3.0 skills until compatibility review;
- prompt/bootstrap/secret/tool files with no license or source pin;
- plugin/runtime packages that promise apply/recovery or subagent behavior V10 has not verified;
- skills that duplicate existing V10 procedures without a measurable improvement.

## Candidate 2 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â VoltAgent Awesome Agent Skills

Status: previously audited.

Repository source is now redirected/renamed as VoltAgent's Claude Code Skills collection.

Decision:

- reuse selected MCP, database, testing, and security skills only;
- no bulk import;
- no vendor framework integration;
- no paid service or external publishing as a default;
- keep a per-skill source/license record.

Relevant candidates from the prior audit:

- Anthropic MCP Builder
- Hugging Face sentence-transformer and datasets skills
- Hugging Face Trackio/Transformers.js
- Supabase Postgres
- PostgresAI migration/query/testing
- Trail of Bits differential/property/static analysis
- OpenAI Playwright/security skills
- Vercel React best practices

These remain candidate-specific and license-reviewed. High-complexity or CC-BY-SA provider sources require explicit adaptation approval.

## Candidate 3 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Vercel OSS Vibe Coding Platform

Status: previously audited and specified.

Evidence reviewed:

- Next.js and AI SDK application;
- Vercel AI Gateway;
- Vercel Sandbox;
- generated files;
- command execution/log streams;
- file explorer;
- live preview;
- automatic stderr repair;
- BotID bot detection;
- no visible user/tenant authorization model;
- no test script in the app;
- no persistent rollback/audit model in the sample.

Recommended action:

- reuse architecture concepts only;
- add provider-neutral model and sandbox adapters;
- require V10 specification/architecture/testing/security/deployment workflows;
- deny host filesystem, sudo, unrestricted network, and production deployment by default;
- do not copy the application or install Vercel dependencies now.

## Candidate 4 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Taste Skill

Repository:
[Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)

License:

- MIT root license.
- Design skill can use optional Node/Chromium browser review.
- Stop hook behavior and scripts require review before adapter use.
- Screenshots and browser inputs may contain private data.

Relevant skills:

- `taste-skill`/`design-taste-frontend`;
- `taste-copywriting`.

Existing V10 overlap:

- UI/UX Designer
- Frontend Engineer
- UI/UX implementation
- frontend engineering
- code-review and testing patterns.

Taste remains the quality/refinement candidate. MotionSites is a separate
external reference/provider candidate and should not be merged into Taste or
made a mandatory design engine.

Decision:

- reference or adapt only a small design critique procedure;
- do not install its local Stop hook;
- do not copy its browser automation scripts;
- do not import the full subskill/asset package;
- no external network or screenshot upload by default.

## Candidate 5 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â MUKE-coder VibeKit

Repository:
[MUKE-coder/vibekit](https://github.com/MUKE-coder/vibekit)

Findings:

- is a Next.js/Claude prompt and reference framework;
- includes an npm CLI-style installer and agent-specific rule generation;
- hardcodes a Next.js/Prisma/Redis/Stripe-oriented stack;
- includes templates, demos, prompts, deployment and design guides;
- no repository license detected by the GitHub license API;
- no per-skill `SKILL.md` catalog was established by the repository review.

Decision:

- exclude from direct reuse;
- no copy or adapter install;
- references may inform V10 planning patterns only;
- license status must be resolved before any file, prompt, CLI, or guide reuse;
- a V10 integration must remain stack-neutral rather than adopt VibeKit's fixed stack.

## Candidate 6 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Datawhale Easy-Vibe

Repository:
[datawhalechina/easy-vibe](https://github.com/datawhalechina/easy-vibe)

Findings:

- educational Vibe Coding curriculum;
- multilingual tutorial content;
- interactive demos and learning maps;
- no production implementation system at the V10 core level;
- repository README declares CC BY-NC-SA 4.0 for tutorial content.

Decision:

- reference as learning/education material only;
- no commercial reuse or content copy under the current license;
- no skill, plugin, or runtime integration;
- no installer or framework copying.

## Candidate 7 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Project Aegis

### V8 verification scope

Project Aegis is an Apache-2.0 skills and workflow library that has already
been considered as a V4/V8 ecosystem candidate. This update treats it as
verification of that candidate, not as a new V10 module or version.

Evidence snapshot:

- upstream repository: [ModernNomad-98/Project-Aegis](https://github.com/ModernNomad-98/Project-Aegis);
- verified source commit: `6934a43ef221da75c487ff2d8a3869d6651bf205`;
- verified skill layout: 265 directories, each with a `SKILL.md`;
- format: YAML frontmatter plus Markdown procedure files and, for some skills,
  supporting `references/` material;
- license: Apache-2.0;
- root `NOTICE`: Project Aegis copyright notice;
- trademark statement: `TRADEMARKS.md` reserves Project Aegis names and
  prohibits misleading affiliation or endorsement;
- host orientation: primarily Claude-style `.claude/skills/`; no proof of
  native Copilot, Kiro, Codex, Cursor, Antigravity or OpenCode runtime
  behavior.

The upstream catalog is an instruction and workflow library, not an installed
execution runtime. Aegis source itself should not be copied in bulk and no
skill may assume that it has host, database, network or deployment authority
that V10 has not granted.

### Aegis capability expansion matrix

Status classifications:

- `IMPLEMENTED`: V10 has repository implementation evidence and a usable V10
  surface.
- `PARTIAL`: meaningful V10 evidence exists, but a comparable Aegis behavior
  or gate is not fully represented.
- `MISSING`: no comparable V10 evidence was found.
- `DUPLICATED`: equivalent V10 behavior exists and direct Aegis import would
  add no value.
- `OPTIONAL`: useful provider, framework or environment-specific procedure
  that belongs outside the stack-neutral core.
- `UNVERIFIED`: source or behavior exists but runtime/adapter evidence is not
  present.

| Capability | Existing V10 evidence | Exact Aegis upstream counterpart | Classification | Recommendation and exact proposed destination |
|---|---|---|---|---|
| Plain-English problem discovery and requirements elicitation | [project-discovery](../../.devkit/skills/project-discovery.md), [requirements-engineering](../../.devkit/skills/requirements-engineering.md), [project-detection](../../.devkit/core/project-detection.md), [new-project](../../.devkit/workflows/new-project.md) and [feature-development](../../.github/skills/feature-development/SKILL.md) | [`project-orchestrator`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/project-orchestrator/SKILL.md) and [`requirements-gathering-facilitator`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/requirements-gathering-facilitator/SKILL.md) | IMPLEMENTED / PARTIAL | Adapt non-binding elicitation questions and stop conditions as an optional enhancement to `.devkit/skills/requirements-engineering.md` and `.devkit/workflows/new-project.md`. Do not add an Aegis orchestrator module. |
| Product specifications and scope approval | [requirements-engineering](../../.devkit/skills/requirements-engineering.md), [task-management](../../.devkit/core/task-management.md), [spec-to-plan](../../.devkit/workflows/new-feature.md) and [scope-review](../../.devkit/workflows/new-feature.md) | [`product-spec-writer`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/product-spec-writer/SKILL.md) and [`acceptance-criteria-reviewer`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/acceptance-criteria-reviewer/SKILL.md) | PARTIAL | Adapt testable acceptance-criteria and explicit non-goal patterns into `.devkit/skills/requirements-engineering.md`, `.devkit/templates/` if an existing template slot is available, and `.devkit/workflows/spec-to-plan.md`. Exclude wholesale PRD behavior. |
| Architecture, domain modeling, ADRs and migration planning | [architecture-design](../../.devkit/skills/architecture-design.md), [ADR creation](../../.devkit/skills/adr-creation.md), [architecture-review](../../.devkit/workflows/architecture-review.md), [domain models](../../.github/skills/architecture-design/SKILL.md) and existing architecture docs | [`architecture-designer`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/architecture-designer/SKILL.md), [`domain-modeler`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/domain-modeler/SKILL.md), [`adr-writer`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/adr-writer/SKILL.md) and [`data-migration-runbook-author`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/data-migration-runbook-author/SKILL.md) | DUPLICATED / PARTIAL | Keep the canonical V10 architecture and ADR skills; adapt domain-model handoff and migration/cutover checklists into `.devkit/skills/architecture-design.md`, `.devkit/skills/adr-creation.md` and `.devkit/workflows/schema-migration.md` where that workflow exists or is approved later. Exclude Aegis architecture bundles. |
| Security threat modeling, RLS, tenant isolation and supply-chain security | [security threat modeling](../../.devkit/skills/security-threat-modeling.md), [approval-governance](../../.devkit/core/approval-governance.md), [database instructions](../../.github/instructions/database.instructions.md), [security instructions](../../.github/instructions/security.instructions.md) and supply-chain/dependency review procedures | [`threat-modeler`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/threat-modeler/SKILL.md), [`rls-policy-auditor`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/rls-policy-auditor/SKILL.md), [`tenant-isolation-reviewer`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/tenant-isolation-reviewer/SKILL.md) and [`supply-chain-security-reviewer`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/supply-chain-security-reviewer/SKILL.md) | PARTIAL | Reuse threat-model, RLS, tenant-negative-test and supply-chain concepts. Adapt only as optional database/security procedures in `.devkit/skills/security-review.md`, `.devkit/skills/ai-threat-modeler.md` and `.github/instructions/database.instructions.md`; maintain provider-neutral core behavior. |
| AI agent safety, prompt-injection defense and AI governance | [AI agent and MCP](../../.devkit/skills/ai-agent-mcp.md), [AI agent and MCP](../../.devkit/skills/ai-agent-mcp.md), [AI evaluation](../../.devkit/skills/ai-evaluation.md), [AI security concept](../../.devkit/core/approval-governance.md) and [approval-governance](../../.devkit/core/approval-governance.md) | [`ai-threat-modeler`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/ai-threat-modeler/SKILL.md), [`prompt-injection-defender`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/prompt-injection-defender/SKILL.md), [`agent-goal-hijack-defender`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/agent-goal-hijack-defender/SKILL.md) and [`ai-governance-risk-reviewer`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/ai-governance-risk-reviewer/SKILL.md) | IMPLEMENTED / PARTIAL | Adapt Aegis goal-hijacking, tool-containment and authorization-negative-test language into `.devkit/skills/ai-threat-modeler.md`, `.devkit/skills/ai-agent-mcp.md` and `.devkit/core/approval-governance.md`. Keep V10's master-orchestrator boundary. |
| QA strategy, automated testing, Playwright and evidence collection | [automated-testing](../../.devkit/skills/automated-testing.md), [QA Engineer agent](../../.github/agents/qa-engineer.agent.md), [testing workflow](../../.devkit/workflows/testing.md), [testing instructions](../../.github/instructions/testing.instructions.md) and evidence tooling | [`qa-strategy-architect`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/qa-strategy-architect/SKILL.md), [`test-plan-designer`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/test-plan-designer/SKILL.md), [`playwright-e2e-engineer`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/playwright-e2e-engineer/SKILL.md) and [`screenshot-evidence-planner`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/screenshot-evidence-planner/SKILL.md) | PARTIAL | Add Playwright and evidence-plan procedures only where accepted; adapt them into `.devkit/skills/automated-testing.md`, `.devkit/workflows/testing.md` and `.github/agents/qa-engineer.agent.md`. Keep framework selection project-detected and optional. |
| Cloud architecture, IaC, CI/CD and environment parity | [deployment skill](../../.devkit/skills/deployment.md), [deployment workflow](../../.devkit/workflows/deployment.md), [deployment instructions](../../.github/instructions/deployment.instructions.md), release workflows and static validation | [`cloud-architecture-decider`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/cloud-architecture-decider/SKILL.md), [`iac-reviewer`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/iac-reviewer/SKILL.md), [`ci-pipeline-architect`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/ci-pipeline-architect/SKILL.md) and [`environment-parity-reviewer`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/environment-parity-reviewer/SKILL.md) | PARTIAL | Adapt provider-neutral decision criteria and IaC/CI gate placement into `.devkit/skills/deployment.md`, `.devkit/workflows/deployment.md` and `.devkit/core/quality-gates` configuration. Concrete AWS/Azure skills remain optional and provider-specific. |
| Deployment readiness, rollback and production approval | [approval-governance](../../.devkit/core/approval-governance.md), [deployment](../../.devkit/workflows/deployment.md), [release readiness report](../../docs/release/RELEASE-CHECKLIST.md), rollback wording in Phase 8 docs and CI environment gates | [`release-readiness-reviewer`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/release-readiness-reviewer/SKILL.md), [`rollback-runbook-author`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/rollback-runbook-author/SKILL.md) and [`gated-deployment-prompt-template`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/gated-deployment-prompt-template/SKILL.md) | IMPLEMENTED / PARTIAL | Reuse checklists and rollback evidence as optional additions to `.devkit/workflows/deployment.md`, `.devkit/core/evidence-management.md` and `.devkit/templates/release-readiness.md` if a template is approved. Named-human production approval remains non-negotiable. |
| Observability, SLOs, incident response and disaster recovery | [evidence-management](../../.devkit/core/evidence-management.md), [deployment workflow](../../.devkit/workflows/deployment.md), incident/rollback documentation and repository release verification | [`observability-by-design`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/observability-by-design/SKILL.md), [`slo-reliability-architect`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/slo-reliability-architect/SKILL.md), [`incident-response-runbook`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/incident-response-runbook/SKILL.md) and [`disaster-recovery-plan-author`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/disaster-recovery-plan-author/SKILL.md) | PARTIAL | Adapt provider-neutral SLO, incident and recovery runbooks into `.devkit/skills/deployment.md`, `.devkit/core/evidence-management.md` and a future `.devkit/workflows/incident-response.md` only after implementation approval. |
| Human approval, authorization boundaries and irreversible-operation controls | [approval-governance](../../.devkit/core/approval-governance.md), [permissions](../../.devkit/config/permissions.yaml), [task-management](../../.devkit/core/task-management.md) and security/stop conditions in workflows | [`human-approval-boundary`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/human-approval-boundary/SKILL.md), [`scoped-approval-register`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/scoped-approval-register/SKILL.md), [`standing-approval-and-auto-advance`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/standing-approval-and-auto-advance/SKILL.md) and [`agent-authorization-matrix`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/agent-authorization-matrix/SKILL.md) | DUPLICATED / PARTIAL | Reuse exact stop conditions and scoped approval register concepts; extend `.devkit/core/approval-governance.md`, `.devkit/config/permissions.yaml` and `.devkit/core/task-management.md`. Do not allow standing approval to cover production deployment or destructive actions. |
| Project-state tracking, memory governance and workflow checkpoints | [context-management](../../.devkit/core/context-management.md), [task-management](../../.devkit/core/task-management.md), [project-context memory](../../.devkit/memory/project-context.md), [decisions memory](../../.devkit/memory/decisions.md) and checkpoint support | [`complete-project-checkpoint`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/complete-project-checkpoint/SKILL.md), [`agent-memory-governance`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/agent-memory-governance/SKILL.md) and [`chat-backlog-reconciliation`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/chat-backlog-reconciliation/SKILL.md) | PARTIAL | Adapt memory provenance, secret filtering and project checkpoint format into `.devkit/core/context-management.md`, `.devkit/core/task-management.md`, `.devkit/memory/project-context.md` and `.devkit/memory/decisions.md`. Do not copy Aegis state runtime or memory database. |
| Skill quality evaluation and behavioral testing | [static validation](../../scripts/validate.py), [skill README](../../.devkit/skills/README.md), [AI evaluation](../../.devkit/skills/ai-evaluation.md) and release validation reports | [`skill-quality-reviewer`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/skill-quality-reviewer/SKILL.md), [`eval-runner-designer`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/eval-runner-designer/SKILL.md) and [`skill-usage-instrumenter`](https://github.com/ModernNomad-98/Project-Aegis/blob/6934a43ef221da75c487ff2d8a3869d6651bf205/.claude/skills/skill-usage-instrumenter/SKILL.md) | PARTIAL / UNVERIFIED | Adapt metadata, behavioral acceptance and stop-condition review into `.devkit/skills/README.md`, `.devkit/config/quality-gates.yaml`, [skill validation script](../../scripts/validate.py) and `.devkit/skills/ai-evaluation.md`. Runtime skill-usage instrumentation is not approved yet. |

### Curated reuse recommendation

Project Aegis should contribute a small, license-verified set of procedures,
not a second module and not a catalog mirror. Recommended reuse candidates:

- `project-orchestrator` and `requirements-gathering-facilitator` ideas:
  elicitation, plain-language routing and stop conditions;
- `product-spec-writer` and `acceptance-criteria-reviewer` ideas:
  testable scope and explicit non-goals;
- `domain-modeler`, `architecture-designer`, `adr-writer` and migration
  runbook ideas;
- `threat-modeler`, `rls-policy-auditor`, `tenant-isolation-reviewer`,
  `supply-chain-security-reviewer`;
- `ai-threat-modeler`, `prompt-injection-defender`,
  `agent-goal-hijack-defender`, `agent-tool-safety-guard`;
- `qa-strategy-architect`, `test-plan-designer`,
  `playwright-e2e-engineer`, `screenshot-evidence-planner`;
- `cloud-architecture-decider`, `iac-reviewer`, `ci-pipeline-architect`,
  `environment-parity-reviewer`;
- `release-readiness-reviewer`, `rollback-runbook-author`;
- `observability-by-design`, `slo-reliability-architect`,
  `incident-response-runbook`, `disaster-recovery-plan-author`;
- `human-approval-boundary`, `scoped-approval-register`,
  `standing-approval-and-auto-advance`, `agent-authorization-matrix`;
- `complete-project-checkpoint`, `agent-memory-governance`;
- `skill-quality-reviewer`, `eval-runner-designer`.

Recommended source of truth: V10 canonical procedures under `.devkit/core/`
and `.devkit/skills/`, thin host adapters under `.github/skills/` or future
adapter directories, and configuration under `.devkit/config/`.

### Exclusions

Do not create a duplicate `Project-Aegis` or `Aegis` module. Do not import all
265 skills, provider-specific bundles, agent persona packs, or framework
autoharnesses. Do not use Aegis as an alternate master orchestrator. Do not
copy skill scripts or supporting executable content until each file,
dependency and license is source-pinned and separately reviewed. Do not imply
V10 affiliation or endorsement by Project Aegis or a Project Aegis trademark.

Manual-only Aegis skills must not become implicit Copilot, Kiro, Claude,
Codex, Cursor, Antigravity or OpenCode capabilities. Host behavior remains
`UNVERIFIED` until a real adapter test is performed.

### Dependencies and licensing

- Apache-2.0 permits reuse and adaptation subject to notice, attribution and
  license preservation; this audit does not convert Apache-2.0 obligations
  into a license grant for any third-party material embedded by Aegis.
- Preserve applicable upstream `LICENSE` and `NOTICE` text in any adapted
  redistribution and include source commit provenance.
- Any individual skill that references an additional repository or script must
  be checked for its own license and third-party obligations.
- `TRADEMARKS.md` requires that modified distributions not use Project Aegis
  trademarks or imply Project Aegis authorization.
- Existing V10 repository license context must be reconciled when a future
  bundle is created; this audit makes no licensing decision.
- Provider-specific skills may require cloud accounts, billing, browser
  dependencies or external APIs. None are defaults and none are approved for
  installation.

## Candidate 8 - VibeRaven

### Provenance and verified release

- Repository: [ohad6k/VibeRaven](https://github.com/ohad6k/VibeRaven)
- Main branch inspected: commit `82dbf759c9bf346224f15c3afa23c3d6543390db`
- Latest GitHub release: `v2.0.2`, published 2026-12-19
- npm latest/dist-tag: `viberaven@2.0.2`
- npm wrapper license: MIT
- repository license: MIT
- upstream package evidence:
  - `viberaven` pins `@viberaven/cli@2.0.2`
  - `@viberaven/mcp@2.0.2` requires Node.js 20+
  - `@viberaven/mcp@2.0.2` depends on `@viberaven/cli@2.0.2` and MCP SDK `^1.0.0`
  - README states `check` requires Node.js 20+, `run --app` requires 24.12+, and `race`/`pg` require 24+
- verified Windows caveats:
  - the README recommends `npx.cmd` when PowerShell execution policy blocks `npx`;
  - upstream documents a Windows Node 24.12.0 abort after a failing Supabase SQL setup in one reproduction;
  - shared application preview and app execution explicitly have restricted adapters and are not OS sandboxes.

VibeRaven should be treated as an optional specialized verification engine,
not as V10's master launch gate. It is strongest for controlled local replay,
PostgreSQL/Supabase behavior checks and provider-specific launch evidence.
Repository static checks are not proof of live provider or database security.

### Public CLI and integration evidence

- The public CLI package exposes a local Studio, repository `check`, app replay,
  race testing, PostgreSQL test execution and preview verification.
- The repository publishes hosted and local MCP surfaces. The hosted server
  exposes public-repository/static-SQL guidance and offline race tools; it
  cannot inspect local/private files or live provider state.
- The local stdio server is `npx -y @viberaven/mcp@2.0.2`. Its repository
  tools can run CLI operations in an explicitly authorized project folder.
- Skills are SKILL.md-based and include RLS, migration safety, race conditions,
  Stripe webhook testing, API diffs and architecture context.
- GitHub integrations include an agent-discovery workflow and a composite
  `viberaven-behavior` action. The action README documents pull-request comment
  and decision behavior, but uses action version `v2.0.0` in its example while
  the package release is `2.0.2`; future use requires pinning and verification.
- Automatic repair is not unrestricted: VibeRaven distinguishes safe recipes,
  `--dry-run`, `requiresUserAction`, user approval and re-verification.

### Capability assessment

Status meanings retain the existing classification: IMPLEMENTED, PARTIALLY
IMPLEMENTED, MISSING, DUPLICATED, OPTIONAL and UNVERIFIED.

| Capability | Existing V10 evidence | VibeRaven exact evidence | Classification | Recommendation and destination |
|---|---|---|---|---|
| Production-readiness repository scanner | V10 release readiness, static validation, security review, deployment and quality-gate workflows | `viberaven@2.0.2 check` scans repository files and writes `.viberaven/` reports; exit 1 means repository blockers | PARTIALLY IMPLEMENTED / OPTIONAL | Reuse only after project detection identifies Vercel/Supabase or a matching provider stack. Adapt a thin `.github/skills/` entrypoint and reference `.devkit/workflows/release-readiness.md` or a future V10 production-verification workflow. Do not make it mandatory or treat it as a security certification. |
| Supabase RLS and database security checks | V10 security threat modeling, database instructions, Aegis RLS/tenant review concepts | Static migration rules for RLS, permissive policies, security-definer functions and Data API grants; experimental local RLS matrix | PARTIALLY IMPLEMENTED / OPTIONAL | Reuse the existing `supabase-rls-check`, `supabase-migration-safety` and RLS-test concepts as provider-specific procedures. Canonicalize useful portions under `.devkit/skills/security-threat-modeling.md` only if stack-neutral; keep live Supabase reads under an optional adapter. |
| Secret exposure and service-role key detection | V10 approval governance and secret-protection rules; static security checks should remain repository-aware | `check` identifies service-role/secret values in client code or `NEXT_PUBLIC_`/`VITE_` variables | PARTIALLY IMPLEMENTED / OPTIONAL | Add Vercel/Supabase secret detection only as an optional stack profile, reusing `.devkit/core/approval-governance.md`, `.devkit/skills/security-threat-modeling.md` and secret-evidence policy. Never print or transmit secret values. |
| Stripe webhook verification | V10 provider-neutral payment and security review concepts exist; no confirmed Stripe-specific canonical test | Skills test webhook idempotency and event ordering in offline PostgreSQL; launch checks detect a missing signature check | OPTIONAL / UNVERIFIED | Reuse/adapt Stripe-specific test skills as optional procedures in `.devkit/skills/automated-testing.md` or a future provider adapter. Do not assume signature coverage verifies live Stripe behavior; require live webhooks and official provider evidence when claimed. |
| Environment configuration drift | V10 project detection and deployment/evidence workflows; no confirmed local/preview/production env comparator | Launch checks detect env differences and provider-context changes; local/live Supabase catalog checks can compare selected provider state | PARTIALLY IMPLEMENTED / OPTIONAL | Adapt env naming/drift evidence into `.devkit/workflows/deployment.md` and `.devkit/core/evidence-management.md`. Live provider state remains optional and requires authorization. |
| Agent context and project mission mapping | V10 context management, project context, decisions memory and task management | `.viberaven/agent-context.md`, `mission-map.md`, tasklists and gate/context JSON map launch gaps and agent loops | DUPLICATED / OPTIONAL | Reference/adapt only precedence and context handoff ideas. V10 memory and approval precedence remain authoritative. Do not install VibeRaven mission files, agent rules or tasklist runtime by default. |
| Architecture context and architecture planning skills | V10 requirements, architecture design, ADR, specialist-agent and spec/workflow surfaces | `architecture-context` asks plain-language questions and routes to a written Architecture Plan before edits | DUPLICATED / OPTIONAL | Reference/adapt the hard-plan-before-edits pattern only through `.devkit/skills/architecture-design.md` and `.devkit/workflows/architecture-review.md`. Do not add an Aegis-style or VibeRaven-style duplicate orchestrator. |
| Production memory and release/version context | V10 context, decision memory and release reports; Aegis project checkpoints are candidate extensions | Studio maps git releases/provider context and supports release diffs; `verify` and `run --app` compare versions and row/state changes | PARTIALLY IMPLEMENTED / OPTIONAL | Reuse release-diff and evidence ideas only as an optional verification output. Integrate with `.devkit/core/context-management.md`, `.devkit/memory/decisions.md` and `.devkit/core/evidence-management.md`; private checkpoints require retention rules. |
| Local Studio, preview, diff review and undo | V10 has no confirmed Studio or interactive branch-preview implementation | Local Studio, timeline, release comparison, fork checkpoint, diff, rewind and reviewed merge preview; checkpoints contain plaintext source/data | UNVERIFIED / OPTIONAL | Reference rather than integrate initially. If approved, expose only as an optional CLI/adapter feature. Require trusted-checkout warning, private-data handling, no live credentials and owner review; do not claim undo or crash recovery. |
| CLI and MCP integration | V10 has local cross-platform CLI and Copilot adapter; no confirmed VibeRaven MCP integration | Published CLI/MCP packages; hosted MCP and local stdio server; tools include readiness, verification, repair, RLS, live-status and package validation | PARTIALLY IMPLEMENTED / UNVERIFIED | Prefer a thin `.github/skills/` MCP/CLI adapter with a canonical V10 procedure. Reuse local stdio only in user-approved disposable workspaces; hosted MCP is read-only guidance/static-SQL and must not be presented as local-repository access. Marketplace/native client acceptance remains untested. |
| GitHub Actions and CI/CD readiness checks | V10 has validate/test/build/release workflows and static CI governance | Agent-discovery workflow; composite behavior action can replay app/base changes and post PR comments; `check --strict` provides a CI verdict | PARTIALLY IMPLEMENTED / OPTIONAL | Reference/adapt the behavior replay action only for Node/PostgreSQL apps. V10 remains gate owner. Pin action version and SHA if adopted, use minimum permissions, avoid secrets on fork PRs, and keep `MATCH/DIFFERENCE/BLOCK/INCONCLUSIVE` semantics explicit. |
| Safe repair recipes, dry-run and verification | V10 approval governance and evidence/re-verification procedures; no confirmed VibeRaven repair execution | CLI `fix --gap --dry-run`, supported healing, requiresUserAction boundaries and re-check guidance; local MCP heal tool can apply authorized repairs | PARTIALLY IMPLEMENTED / OPTIONAL | Reuse dry-run/diff/evidence patterns in `.devkit/core/approval-governance.md` and `.devkit/workflows/new-feature.md`. Database/RLS enablement, migrations, credentials and production changes always require explicit approval. |
| Database concurrency/race testing | V10 testing workflow and Aegis QA concepts; no dedicated PostgreSQL interleaving engine confirmed | Offline PostgreSQL 18 race engine, transaction scenarios and RLS role/claim specs; bounded by supplied SQL/spec/orders | PARTIALLY IMPLEMENTED / OPTIONAL | Reuse as an optional V10 database test procedure under `.devkit/skills/automated-testing.md` and `.devkit/workflows/testing.md`. Require a negative/failing control and synthetic data; do not report enumeration as production incident frequency. |
| Production go-live evidence and live URL verification | V10 release checklist and deployment approval; no confirmed live URL or live Supabase/Vercel observation | Local launch review/audit and optional Supabase live catalog checks; live URL proof skills/Studio evidence are previewed or provider-limited | MISSING / UNVERIFIED | Keep live verification outside repository-only checks. Add a future evidence template under `.devkit/core/evidence-management.md` requiring HTTP status, immutable URL/revision, provider observation, rollback and named-human approval. Vercel live reads are unsupported in upstream evidence. |
| Provider-specific compatibility and limitations | V10 is stack-agnostic and project-detection governed | Strongest for Node/Next.js, PostgreSQL/Supabase, Vercel and Stripe; edge functions, Storage, Auth and hosted services are incomplete or excluded | OPTIONAL | Detect the provider and activate only matching skills. Keep generic core independent. Document Node/OS/database and application constraints, and exclude unsupported Next.js, Supabase or Vercel behavior instead of inferring support. |

### MCP, local-host and security constraints

MCP support is useful but not universal:

- The hosted MCP server is streamable HTTP, unauthenticated for public guidance,
  and can inspect public repositories or supplied SQL. It is not a local
  repository or private-provider connection.
- The local MCP server is stdio, requires Node.js 20+ and should be scoped to
  explicit allowed project roots. `tools/list` or marketplace manifests do not
  prove successful execution.
- MCP tools can read repository context and optionally apply supported repairs;
  apply tools remain owner-authorized, dry-run/preview capable and require
  verification.
- Live Supabase flows use browser sign-in and read scopes, with credentials
  kept outside chat/MCP arguments and session-only or explicitly persisted
  Windows DPAPI options. V10 should not implement or request credential flows
  unless separately approved.
- App replay executes project code with OS permissions. It is not an OS sandbox,
  and shared Express preview has significant app, module, database and network
  exclusions.
- Repository/Studio checkpoints can contain plaintext source and test data.
  They must be private, excluded or handled by the existing secret/data rules.

### License and attribution

The root VibeRaven repository and the `viberaven`, `@viberaven/cli`,
`@viberaven/mcp` package metadata are MIT licensed. VibeRaven documentation
also identifies `@viberaven/sessions` as Apache-2.0 with upstream notices.

Before reuse or redistribution:

- preserve the upstream MIT copyright and license text for copied/adapted code;
- check Apache-2.0 notice obligations if `@viberaven/sessions` or any Apache-
  licensed upstream component is copied;
- source-pin exact package and Git commit for each integration;
- review per-package third-party dependencies and licenses;
- do not claim VibeRaven affiliation or endorsement.

### Integration decision

Recommended posture:

1. reuse only selected provider-specific skills and CLI verification workflows;
2. add thin Copilot/VS Code adapters after an implementation plan and runtime test;
3. use local MCP only for repository-scoped checks and owner-authorized healing;
4. keep V10 as the specification, architecture, approval, task, security, QA,
   evidence and deployment authority;
5. make Vercel/Supabase/Stripe checks conditional on project detection;
6. exclude bulk skill copying, default hosted MCP connection, automatic repair,
   live credential collection and live production writes;
7. require human approval for database changes, migrations, destructive actions,
   risky fixes and production deployment.

No VibeRaven dependency or implementation file is approved by this audit.

## Candidate 9 - ECC (Everything Claude Code)

### Provenance and release evidence

- Repository: [affaan-m/ECC](https://github.com/affaan-m/ECC)
- Inspected main commit: `b5aa19e15c8fd370319ea22f8d1104d42aa0af34`
- Universal package: `ecc-universal@2.2.3`, Node.js 18+
- AgentShield package: `ecc-agentshield@1.6.0`, Node.js 20+
- Root and package metadata: MIT
- Inspected counts: 72 root agent Markdown files and 329 directories with
  `SKILL.md`; ECC README advertising claims 99 legacy command shims, while the
  inspected `legacy-command-shims/` compatibility archive contains 12 shims.
- ECC is primarily Claude-oriented and offers capability-limited adapters for
  Codex, Kiro, Cursor, OpenCode, Gemini, Zed, Copilot and other harnesses.

ECC is a broad harness toolkit, not a replacement for V10. Its strongest
reusable ideas are bounded hooks, project/team/user memory, explicit learning
promotion, research-first skills, thin cross-harness adapters, installer
conflict handling and AgentShield evidence. Bulk copying is rejected because it
would duplicate V10 orchestration and increase unverified host behavior.

### ECC capability matrix

| Capability | Existing V10 evidence | ECC evidence | Classification | Recommendation and exact proposed destination |
|---|---|---|---|---|
| Master orchestration and lifecycle | [Orchestrator](../../.devkit/agents/orchestrator.md), [execution engine](../../.devkit/core/execution-engine.md), [task management](../../.devkit/core/task-management.md) and [workflow catalog](../../.devkit/workflows/README.md) | ECC plan/test/implement/review/verify/remember loop and [ECC 2 reference architecture](https://github.com/affaan-m/ECC/blob/b5aa19e15c8fd370319ea22f8d1104d42aa0af34/docs/ECC-2.0-REFERENCE-ARCHITECTURE.md) | DUPLICATED / PARTIAL | Keep V10 orchestrator authoritative. Adapt selective loop or worktree ideas only into `.devkit/core/execution-engine.md` and `.devkit/workflows/`; do not add an ECC master. |
| Specialist agents | [20 V10 agents](../../.devkit/agents/README.md), [agent registry](../../.devkit/config/agent-registry.yaml) and [.github/agents/](../../.github/agents/) | [ECC 72-agent catalog](https://github.com/affaan-m/ECC/tree/b5aa19e15c8fd370319ea22f8d1104d42aa0af34/agents), including architecture, database, build, ML, e2e and review roles | DUPLICATED / PARTIAL | Reuse only measured missing specialties or stronger role boundaries into `.devkit/agents/<role>.md`, the agent registry and thin `.github/agents/` projections. Reject role-count expansion. |
| Skill registry | [Reusable skill contract](../../.devkit/skills/README.md) and 28 canonical skills | [329 ECC SKILL.md implementations](https://github.com/affaan-m/ECC/tree/b5aa19e15c8fd370319ea22f8d1104d42aa0af34/skills), catalog and host validators | PARTIALLY IMPLEMENTED / OPTIONAL | Reuse selected per-skill procedures only, preserving `.devkit/skills/` as canonical and `.github/skills/<name>/SKILL.md` as thin adapters. No bulk import. |
| Workflow lifecycle | [13+ lifecycle workflows](../../.devkit/workflows/README.md), quality gates and evidence contracts | ECC plan/test/implement/review/verify/remember loop, council and verification skills | DUPLICATED / PARTIAL | Adapt fresh-context review and explicit loop exit criteria into existing V10 testing, code-review and release workflows. |
| Commands and legacy shims | V10 workflow activation and `.github/prompts/` | [ECC commands](https://github.com/affaan-m/ECC/tree/b5aa19e15c8fd370319ea22f8d1104d42aa0af34/commands) and [legacy archive](https://github.com/affaan-m/ECC/tree/b5aa19e15c8fd370319ea22f8d1104d42aa0af34/legacy-command-shims) | DUPLICATED / OPTIONAL | Keep skills/workflows as canonical. Do not load legacy shims by default; permit only thin host-specific mapping after approval. |
| Rules and always-loaded instructions | V10 core policy, `.github/instructions/` and adapter guidance | [ECC rules](https://github.com/affaan-m/ECC/tree/b5aa19e15c8fd370319ea22f8d1104d42aa0af34/rules), common/language steering and Kiro steering | PARTIALLY IMPLEMENTED / OPTIONAL | Adapt evidence-backed language rules into existing instruction files. Do not create second rule precedence or duplicate core policy. |
| Hook runtime and event dispatch | V10 approval and quality gates; no general lifecycle hook runtime by default | [ECC hooks.json](https://github.com/affaan-m/ECC/blob/b5aa19e15c8fd370319ea22f8d1104d42aa0af34/hooks/hooks.json), metadata, profiles and `scripts/hooks/` | OPTIONAL / UNVERIFIED | Reuse profile, stable-ID, timeout and conflict patterns. Adopt only in tested adapters, with canonical policy in `.devkit/core/` and explicit opt-in. |
| Destructive-command protection | [Approval governance](../../.devkit/core/approval-governance.md) and workflow stop conditions | ECC pre-tool GateGuard and destructive-operation blockers | DUPLICATED / PARTIALLY IMPLEMENTED | Absorb reviewed command classes into optional host hooks only. Hook blocking cannot replace scoped human approval or rollback evidence. |
| Context compaction and handoffs | [Context management](../../.devkit/core/context-management.md), task handoff shape and project memory | ECC strategic compact, SessionStart/PreCompact/Stop lifecycle, Plan Canvas and context monitors | IMPLEMENTED / OPTIONAL | Adapt logical compaction thresholds and handoff summaries into `.devkit/core/context-management.md` and workflow handoff templates. |
| Memory architecture | V10 project-context and decisions records with source/status/scope metadata | ECC [Memory Vault design](https://github.com/affaan-m/ECC/blob/b5aa19e15c8fd370319ea22f8d1104d42aa0af34/docs/design/ecc-memory-vault.md), create-only Markdown scopes, CLI and opt-in MCP | PARTIALLY IMPLEMENTED | Improve V10 memory with kind/status/link fields, bounded retrieval, unreviewed context, project/team/user scope and doctor checks. Destinations: `.devkit/core/context-management.md` and `.devkit/memory/`. |
| Continuous learning and instincts | V10 explicitly reviewed memory changes; no automatic instinct extraction | [continuous-learning-v2](https://github.com/affaan-m/ECC/blob/b5aa19e15c8fd370319ea22f8d1104d42aa0af34/skills/continuous-learning-v2/SKILL.md), project instincts and confidence scoring | OPTIONAL / UNVERIFIED | Do not enable by default. If approved: opt-in observation, project isolation, redaction, confidence thresholds and human promotion only. |
| Continuous-learning privacy | V10 secret protection and evidence exclusion | ECC secret redaction, project/user storage, observer permissions and session controls | PARTIALLY IMPLEMENTED / OPTIONAL | Add transcript/secret/cross-project leakage tests before learning runtime. Destinations: `.devkit/core/context-management.md`, `.devkit/core/approval-governance.md` and `.devkit/memory/`. |
| Research-first workflow | V10 project discovery and architecture/review procedures | ECC [search-first](https://github.com/affaan-m/ECC/blob/b5aa19e15c8fd370319ea22f8d1104d42aa0af34/skills/search-first/SKILL.md), [deep-research](https://github.com/affaan-m/ECC/blob/b5aa19e15c8fd370319ea22f8d1104d42aa0af34/skills/deep-research/SKILL.md), docs lookup and research ops | IMPLEMENTED / DUPLICATED / OPTIONAL | Reuse source-citation, untrusted-source and sub-question patterns in project discovery and architecture. A new `.devkit/skills/research-first.md` requires approval. |
| Technology selection | V10 project detection and ADR architecture workflow | ECC deep research, Exa/Firecrawl MCP and provider/tool skills | PARTIALLY IMPLEMENTED | Add a documented evidence gate to architecture and ADR work; provider MCP remains optional and never mandatory. |
| AgentShield | [Security threat modeling](../../.devkit/skills/security-threat-modeling.md), static validation and CI gates | `ecc-agentshield@1.6.0`, separate MIT package/source, static and evidence-pack scanner | PARTIALLY IMPLEMENTED / OPTIONAL / UNVERIFIED | Integrate only as pinned, opt-in static configuration scanning. Destinations: `.devkit/skills/security-threat-modeling.md`, security-audit workflow and CI. |
| MCP configuration and health | [AI agent/MCP skill](../../.devkit/skills/ai-agent-mcp.md) and no default MCP install | ECC broad MCP catalog, memory MCP, health hooks and MCP dependency review | PARTIALLY IMPLEMENTED | Reuse health, allowlist, secret and fail-closed patterns. Keep provider servers project-selected and optional. |
| Memory/tool boundaries | V10 secret protection, tool approval and evidence controls | ECC memory rejects secret-shaped writes, limits MCP tools and uses explicit scopes | IMPLEMENTED / PARTIALLY IMPLEMENTED | Preserve V10 approval precedence and add negative checks for memory poisoning, symlinks, truncation and cross-harness identity spoofing. |
| Installer and update mechanism | V10 cross-platform CLI lifecycle concepts | ECC Node.js and shell/PowerShell installers with profiles, modules, preview and conflict preservation | PARTIALLY IMPLEMENTED / OPTIONAL | Borrow profile/module ownership, preview, non-destructive conflict and uninstall patterns into `src/engine/` and installer tests. |
| Hook update/uninstall governance | V10 installer lifecycle and approval governance | ECC tracks owned entries for idempotent updates and safe uninstall; hook enablement requires explicit choice | IMPLEMENTED / PARTIALLY IMPLEMENTED | Reuse stable ownership IDs and remove-only-owned behavior in V10. Destination: `src/engine/`, `src/utils/` and lifecycle tests. |
| Verification loops and evidence | V10 testing, code review, security audit and evidence workflows | ECC verification loop, validators, TDD skills and fresh-context review | DUPLICATED / PARTIALLY IMPLEMENTED | Keep V10 evidence schema. Adapt fresh-context review and loop exit criteria into testing/code-review workflows. |
| Continuous-learning promotion | V10 memory must be explicitly reviewed and promoted | ECC instincts can evolve into skills, commands or agents after clustering | MISSING / OPTIONAL | Future promotion requires source provenance, review, confidence threshold, project scope, diff preview and human approval. |
| Cross-harness adapters | V10 adapter compatibility contract and Copilot surface | ECC thin source-surface adapters and native plugin/CLI packages | PARTIALLY IMPLEMENTED / UNVERIFIED | Reuse thin SKILL.md/rules/MCP adaptation patterns. No host support claim until product/runtime tests. |
| GitHub Copilot | V10 instructions, agents, skills and prompt files; runtime unverified | ECC instructions/prompts, `.github/skills/`, Copilot CLI target; no Copilot hook adaptation | PARTIALLY IMPLEMENTED / UNVERIFIED | Reuse only selected skill procedures that add measurable coverage. Do not add ECC command/prompt/agent duplicates. |
| Kiro | V10 Kiro remains planning-only | ECC [Kiro README](https://github.com/affaan-m/ECC/blob/b5aa19e15c8fd370319ea22f8d1104d42aa0af34/.kiro/README.md), steering, skills and IDE hooks | PARTIALLY IMPLEMENTED / UNVERIFIED | Reuse mapping patterns only. Future thin `.kiro/` implementation needs real IDE/CLI validation. |
| Legacy/salvage governance | V10 preserves existing capability through canonical workflows | ECC explicitly inventories legacy artifacts and refuses blind archive import | PARTIALLY IMPLEMENTED | Add a future archive/salvage policy only if needed. Never import private legacy context or stale translations. |
| License and redistribution | V10 owns a separate repository license | ECC and AgentShield root/package metadata are MIT; third-party dependency terms require review | IMPLEMENTED / UNVERIFIED | Preserve MIT copyright/permission text and source commit. Review nested assets, scripts and dependencies. |

### ECC duplicate and missing capability conclusions

Direct duplicates:

- orchestration and task decomposition;
- specialist roles where names differ but duties overlap;
- TDD, security, code-review and testing workflows;
- slash command shims for skills already canonical in V10;
- memory handoffs and project context;
- generic cross-harness adapters;
- project rules and language instruction files.

Useful complements rather than duplicates:

- hook profiles, stable IDs and non-destructive lifecycle configuration;
- bounded, fail-closed memory-vault behavior;
- project-scoped continuous learning with explicit promotion;
- AgentShield static agent-config evidence;
- MCP health and dependency inventory;
- host capability matrices and static adapter validation;
- legacy-artifact and staleness governance.

Missing or not established in V10:

- an opt-in general lifecycle hook runtime;
- an implemented cross-harness memory service;
- reviewed project-scoped lesson extraction;
- a dedicated research-first canonical skill;
- an integrated AgentShield-style AI configuration scanner;
- a fully validated Kiro adapter.

No ECC capability is approved for automatic installation by this audit.

### ECC compatibility matrix

| Surface | ECC evidence | V10 posture | Runtime claim |
|---|---|---|---|
| Linux | Core CLI and adapters; Bash/Python optional features | Project-detected cross-platform core | UNVERIFIED |
| macOS | Core supported; standalone GAN Bash limitation documented | No host claim | UNVERIFIED |
| Windows native | Universal package/PowerShell support with native limitations | V10 cross-platform target | UNVERIFIED; upstream observer/memory defects remain |
| Windows + WSL | ECC documents Linux paths | V10 environment-neutral policy | UNVERIFIED |
| Claude Code | ECC stable primary/plugin path | No dedicated Claude runtime implementation claimed | ECC native behavior is upstream evidence; V10 integration is UNVERIFIED |
| GitHub Copilot Chat | Instruction/prompt adapter; hooks not adapted | V10 Copilot first-adapter content | PARTIALLY IMPLEMENTED / runtime UNVERIFIED |
| GitHub Copilot CLI | Beta project adapter; skills/agents/rules, no hooks/shims | V10 Copilot target | UNVERIFIED |
| Kiro IDE/CLI | ECC steering, skills and hook files | No native V10 implementation | UNVERIFIED |
| Codex | Native plugin/config support; hook parity differs | Future adapter target | UNVERIFIED |
| Cursor | Beta adapter; loading and hooks vary by build | Future adapter target | UNVERIFIED |
| OpenCode | Beta plugin; provider and hook parity differs | Future adapter target | UNVERIFIED |
| Antigravity | Experimental native plugin; lifecycle/MCP acceptance pending | Future adapter target | UNVERIFIED |
| Gemini, Zed, Qwen, Hermes, OpenClaw, Kimi, others | Experimental or instruction-oriented ECC adapters | No V10 support claim | UNVERIFIED |

### ECC hook, memory and secret security review

ECC hooks can block or amend Bash/PowerShell, edit/write, MCP, session, compact,
prompt and stop behavior. Hook profiles, stable IDs, input caps, regex timeout,
tracked-rule trust, secret handling and safe uninstall reduce risk, but enabling
a project or global hook remains an execution decision.

Requirements for any future V10 integration:

- never enable ECC or ECC-derived hooks automatically;
- preserve human approval for destructive operations, migrations and production;
- do not enable repository-authored tracked Hookify rules by default;
- validate symlinks, oversized input, malformed JSON, regex timeout and fail-open
  behavior;
- keep hook input bounded and transcripts restricted;
- never include secret values in hook logs, context or memory;
- treat hook and skill files as untrusted repository content until scanned;
- require Windows, macOS and Linux tests.

ECC Memory Vault is safer than unrestricted session memory: it is
Markdown-first, create-only, unreviewed, bounded, secret-shaped write-rejected
and explicit in project/team/user scope. It is not an OS sandbox and cannot
protect a malicious same-OS-user process. Recalled memory can also be hostile
and requires a poisoning-defense policy.

For V10 memory integration:

- memory remains data, never executable policy;
- user scope is explicitly requested;
- project/team scope is bounded and protected;
- recalled text is checked against current evidence;
- team memory is reviewed before governed use;
- direct memory read does not imply authorization or truth;
- private transcripts are never imported silently;
- memory search and handoff events produce auditable evidence.

AgentShield 1.6.0 is MIT and Node.js 20+. ECC provides static and evidence-pack
scanning examples. Coverage limits include active prompt-injection testing,
sandbox execution, taint/LLM analysis and auto-fix being absent or separately
configured.

For V10:

- pin package version and integrity;
- avoid lifecycle/install scripts unless explicitly approved;
- default to static read-only scanning;
- retain evidence-pack redaction;
- treat findings as advisory until reviewed;
- do not claim live production, runtime or host security from a scanner result;
- require separate approval for auto-fix and sandbox/LLM modes.

### ECC lean integration plan

Priority 1:

1. add an optional research-first/evidence-citation procedure;
2. strengthen memory precedence, handoff and secret/privacy contracts;
3. define strict gates before any continuous-learning trial;
4. add AgentShield as a pinned optional security skill;
5. add MCP health/dependency review patterns without enabling the broad catalog.

Priority 2:

1. adapt selected ECC agent roles that fill a measured V10 gap;
2. adapt verification-loop and fresh-context review patterns;
3. adapt stable hook IDs, profiles and non-destructive conflict handling;
4. improve installer preview/update/rollback tests;
5. add Kiro/Copilot runtime compatibility fixtures.

Priority 3:

1. evaluate continuous-learning runtime in an isolated opt-in test;
2. evaluate memory MCP against V10 memory contracts;
3. evaluate lifecycle hook parity for supported hosts;
4. consider a curated skill bundle after per-skill license/source review;
5. archive ECC-specific command/agent duplicates.

Excluded by default:

- all 329 skills and 72 agents;
- ECC's advertised legacy command-shim surface, including the 12-file archive;
- automatic Hookify tracked-rule trust;
- automatic continuous learning or instinct promotion;
- full MCP catalog and hosted/proprietary provider integrations;
- AgentShield auto-fix or unpinned npm execution;
- Kiro, Copilot, Codex or Cursor support claims without real host tests;
- ECC memory, hooks or instincts replacing V10 canonical policy.

### ECC license assessment

ECC, `ecc-universal@2.2.3` and `ecc-agentshield@1.6.0` package metadata are MIT.
MIT permits reuse and adaptation subject to preserving copyright and permission
notice and not implying endorsement.

Before reuse:

- record source commit and package integrity;
- preserve upstream MIT notices in copied/adapted redistribution;
- inspect nested third-party assets and dependencies;
- review npm lifecycle/install scripts;
- review network, shell, filesystem and secret access;
- do not copy private `.env`, local settings, session data or legacy operator
  context;
- do not copy ECC Tools/ECC Pro hosted-service terms or commercial features.

ECC Tools, ECC Pro and GitHub App features are separate hosted surfaces and are
not established V10 capabilities.

### ECC validation strategy

Before implementation approval:

1. run V10 static structure and YAML validation;
2. validate source/skill/license provenance for every reused ECC file;
3. run ECC validators or source-pinned equivalents in a disposable copy;
4. test memory create/search/read/doctor with synthetic data and no secrets;
5. test tracked Hookify rules remain disabled by default;
6. test destructive, edit, prompt, MCP and lifecycle hook decisions;
7. test hook behavior on Windows native/PowerShell, macOS and Linux;
8. test AgentShield in static-only mode with synthetic vulnerable fixtures;
9. test Copilot Chat/VS Code and Copilot CLI discovery separately;
10. test Kiro IDE/CLI with an actual product version;
11. confirm no package install, network callback or credential path runs by
   surprise;
12. rerun V10 tests and verify existing workflows remain unchanged.

Host-support evidence must include product/interface/version, operating system,
shell, installation scope, discovered assets, success/negative fixtures,
permissions, package integrity and known untested capabilities.

No ECC implementation or runtime validation is claimed by this audit.

## Candidate 10 - GodMode

### Provenance and verified release evidence

- Repository: [NoobyGains/godmode](https://github.com/NoobyGains/godmode)
- Inspected master commit: `9759e7a9f76e21d79bca8a7cf9e0760d9a939eca`
- Package and plugin manifest version: `2.1.2`
- License: MIT; copyright holder listed as David
- Package engine: Node.js 20+
- Package runtime dependencies: none in `package.json`
- Inspected skill count: 33 directories containing `SKILL.md`
- GodMode 2.0 changelog states that 36 skills became 33; this is consistent
  with the current tree and repository docs.
- Agent definitions: one read-only `code-reviewer.md` agent
- Commands: slash entrypoints are skills; no maintained `commands/` directory
- Hooks: Claude SessionStart/UserPromptSubmit and Cursor SessionStart adapters
- Validation: zero-dependency `node scripts/validate.js --ci`, shell hook/bin/
  manifest tests and harness-specific acceptance scripts
- GodMode claims cross-platform CI on Linux, macOS and Windows Git Bash; it
  also ships a Windows PowerShell acceptance script.

GodMode is primarily a workflow and discipline package, not a complete
software-engineering operating system. It provides strong, evidence-oriented
patterns for DEFINE/PLAN/EXECUTE/REVIEW/SHIP, but V10 should remain the master
orchestrator and adapt only the parts that improve the canonical core.

### Five-phase V10 assessment

| GodMode phase | Existing V10 implementation evidence | Classification | GodMode upstream evidence | Recommendation and exact destination |
|---|---|---|---|---|
| DEFINE: intent, alternatives, specification approval | [project discovery](../../.devkit/skills/project-discovery.md), [requirements engineering](../../.devkit/skills/requirements-engineering.md), [specification writing](../../.devkit/skills/specification-writing.md), [new project](../../.devkit/workflows/new-project.md), [new feature](../../.devkit/workflows/new-feature.md) | PARTIALLY IMPLEMENTED | [`rationale`](https://github.com/NoobyGains/godmode/blob/9759e7a9f76e21d79bca8a7cf9e0760d9a939eca/skills/rationale/SKILL.md), [`intent-discovery`](https://github.com/NoobyGains/godmode/blob/9759e7a9f76e21d79bca8a7cf9e0760d9a939eca/skills/intent-discovery/SKILL.md), design approval and builder-check | Adopt one-question discovery, explicit alternatives, anti-goals and visible approval semantics. Enhance `.devkit/skills/requirements-engineering.md`, `.devkit/skills/specification-writing.md` and `.devkit/workflows/new-feature.md`; retain V10 approval records. |
| PLAN: architecture, dependencies, atomic tasks, acceptance | [architecture design](../../.devkit/skills/architecture-design.md), [ADR creation](../../.devkit/skills/adr-creation.md), [task management](../../.devkit/core/task-management.md), [execution engine](../../.devkit/core/execution-engine.md) | PARTIALLY IMPLEMENTED | [`task-planning`](https://github.com/NoobyGains/godmode/blob/9759e7a9f76e21d79bca8a7cf9e0760d9a939eca/skills/task-planning/SKILL.md), exact files/signatures/tests/interfaces, self-review | Adopt atomic task, interface-consumption and acceptance-coverage fields in `.devkit/core/task-management.md`, task plans/workflows and a future canonical implementation-plan template. |
| EXECUTE: direct, delegated, parallel and team routing | [execution engine](../../.devkit/core/execution-engine.md) and V10 workflow orchestration | PARTIALLY IMPLEMENTED | [`using-godmode`](https://github.com/NoobyGains/godmode/blob/9759e7a9f76e21d79bca8a7cf9e0760d9a939eca/skills/using-godmode/SKILL.md), delegated/inline/parallel/team skills and [`model-routing`](https://github.com/NoobyGains/godmode/blob/9759e7a9f76e21d79bca8a7cf9e0760d9a939eca/skills/model-routing/SKILL.md) | Make GodMode's routing table the primary execution-mode model in `.devkit/core/execution-engine.md` and `.devkit/workflows/`. Keep subagent availability, cost and permissions host-verified. |
| REVIEW: specification, quality, testing, security | [code review](../../.devkit/skills/code-review.md), [QA/testing](../../.devkit/skills/automated-testing.md), [security threat modeling](../../.devkit/skills/security-threat-modeling.md), [security audit](../../.devkit/workflows/security-audit.md) | PARTIALLY IMPLEMENTED | [`code-review`](https://github.com/NoobyGains/godmode/blob/9759e7a9f76e21d79bca8a7cf9e0760d9a939eca/skills/code-review/SKILL.md) and [`cross-model-review`](https://github.com/NoobyGains/godmode/blob/9759e7a9f76e21d79bca8a7cf9e0760d9a939eca/skills/cross-model-review/SKILL.md) | Adopt two-stage spec/quality review and exact finding triage. Destination: `.devkit/skills/code-review.md`, `.devkit/workflows/code-review.md`, `.devkit/workflows/testing.md` and security/audit workflows. |
| SHIP: integration, verification, release approval, cleanup | [release](../../.devkit/workflows/release.md), [deployment](../../.devkit/workflows/deployment.md), [merge protocol](../../.devkit/core/approval-governance.md), [evidence management](../../.devkit/core/evidence-management.md) | PARTIALLY IMPLEMENTED | [`merge-protocol`](https://github.com/NoobyGains/godmode/blob/9759e7a9f76e21d79bca8a7cf9e0760d9a939eca/skills/merge-protocol/SKILL.md), [`completion-gate`](https://github.com/NoobyGains/godmode/blob/9759e7a9f76e21d79bca8a7cf9e0760d9a939eca/skills/completion-gate/SKILL.md), [`quality-gates`](https://github.com/NoobyGains/godmode/blob/9759e7a9f76e21d79bca8a7cf9e0760d9a939eca/skills/quality-gates/SKILL.md) | Adopt explicit landing choices, exact cleanup ownership and fresh output evidence. Keep human approval in V10 canonical policy and named release/deployment workflows. |

### GodMode capability matrix

| Capability | Existing V10 evidence | GodMode evidence | Classification | Recommendation and exact destination |
|---|---|---|---|---|
| Intelligent execution routing | [execution engine](../../.devkit/core/execution-engine.md) supports sequential/parallel and host-capability fallback | `using-godmode` direct/inline/delegated/parallel/team routing; teams only for collaborating pairs | PARTIALLY IMPLEMENTED | Adopt routing and lightest-mode-first table in `.devkit/core/execution-engine.md`. Replace examples of speculative delegation with host capability checks. |
| Agent collaboration and file ownership | V10 task management permits disjoint ownership and one integrator | Delegated fresh implementer/reviewer; parallel worktrees; team file ownership and shared task list | PARTIALLY IMPLEMENTED | Extend `.devkit/core/task-management.md` with exact file ownership, interfaces, report paths and integrator/ledger fields. |
| Reference-first development | V10 project discovery, architecture and ADR skills; no dedicated reference-first skill | `reference-first`, internal precedent first, external candidate research and licence checks | PARTIALLY IMPLEMENTED | Add a canonical reference-first stage to `.devkit/skills/project-discovery.md`, architecture design and ADR creation. Keep source verification in `.devkit/skills/grounding` if implemented. |
| GitHub and codebase research | V10 project discovery/code review search patterns | `reference-first`, codebase-conventions and GitHub search references | PARTIALLY IMPLEMENTED | Reuse search routing and source-citation formats. Destination: `.devkit/skills/project-discovery.md`, `.devkit/skills/architecture-design.md` and a future optional research skill. |
| Design reference research | V10 UI/UX and architecture skills | `ui-research`, UI engineering and system-design references | DUPLICATED / PARTIALLY IMPLEMENTED | Adapt researched pattern/trade-off/test-state requirements into `.devkit/skills/ui-ux-implementation.md` and `.devkit/skills/architecture-design.md`; do not copy the visual market catalogue. |
| Test-driven development | [automated-testing](../../.devkit/skills/automated-testing.md) and test-first workflow behavior | `test-first` red/green/refactor protocol and bug regression red-green-red-green evidence | DUPLICATED / PARTIALLY IMPLEMENTED | Strengthen `.devkit/skills/automated-testing.md` and `.devkit/workflows/testing.md` with observed-failure and fix-reverted evidence. |
| Two-stage review | V10 code-review skill and fresh reviewer agent | `code-review` stage 1 specification, stage 2 quality, with severity and explicit ruling | PARTIALLY IMPLEMENTED | Adopt separate findings verdicts and reviewer constraints in `.devkit/skills/code-review.md`, `.devkit/workflows/code-review.md` and `.github/agents/qa-engineer.agent.md`. |
| Cross-model review | V10 has no confirmed outside-model review adapter | `cross-model-review` asks for a different model family and records fallback | MISSING / OPTIONAL | Add as an optional review stage to release/security workflows. Require host support, model-family evidence and no write access. |
| Completion gate | V10 evidence-management rules; no universally enforced final-message stop check | `completion-gate` requires fresh output and Claude one-shot Stop hook | PARTIALLY IMPLEMENTED | Adopt the evidence record and no-success-claim rule in `.devkit/core/evidence-management.md`, final workflow report and Claude-only optional hook. |
| Workspace isolation | V10 approval and task management, no dedicated worktree workflow | `workspace-isolation` detects existing worktrees, protects `.gitignore`, records baseline tests and cleanup | PARTIALLY IMPLEMENTED | Add an optional canonical worktree procedure to `.devkit/core/execution-engine.md`, `.devkit/workflows/new-feature.md`, `.devkit/workflows/bug-fix.md` and implementation workflows. |
| Error recovery | V10 debugging-repair and execution failure stops | `fault-diagnosis` and `error-recovery` count attempts, use differing approaches and stop/red ladder | PARTIALLY IMPLEMENTED | Strengthen `.devkit/skills/debugging-repair.md`, `.devkit/core/execution-engine.md` and `.devkit/workflows/bug-fix.md` with attempt limits and rollback. |
| Project-level skill priority | V10 skill catalog activates by trigger/context but has no project-priority manifest | GodMode `using-godmode` global skill check and harness skill descriptions | PARTIALLY IMPLEMENTED | Add optional project skill priority/conflict declarations to `.devkit/config/toolkit.yaml` or a future project-profile manifest. Keep canonical precedence in context management. |
| Skill authoring and validation | V10 skill contract and static structure validator | `writing-skills` RED/GREEN/REFACTOR and zero-dependency metadata/format/trigger validator | PARTIALLY IMPLEMENTED | Reuse baseline-eval and stricter metadata rules in `.devkit/skills/writing-skills.md` if added and `scripts/validation_engine.py`; retain repository conventions. |
| Knowledge capture | V10 project context and decisions memory with status/evidence | `knowledge-capture` native harness memory, project docs and explicit consent | PARTIALLY IMPLEMENTED | Improve V10 memory filtering, deduplication and promotion consent in `.devkit/core/context-management.md`, `.devkit/memory/project-context.md` and `.devkit/memory/decisions.md`. |
| Model routing and cost control | V10 no model-tier or dispatch-cost contract | Model tiers, effort settings and ledger cost lines | MISSING / OPTIONAL | Add a host-neutral dispatch metadata field to task/ledger records. Keep concrete model names adapter-specific and never assume provider access or cost. |
| Agent briefing and ledger | V10 task handoff schema | Structured implementer/reviewer briefs, report files and disk ledger after compaction | PARTIALLY IMPLEMENTED | Extend `.devkit/core/task-management.md` and `.devkit/core/context-management.md` with implementer/report/ledger/ruling fields. |
| Grounding and source provenance | V10 operating principles require evidence; no dedicated external-source gate | `grounding` primary-source ladder and source/date recording | PARTIALLY IMPLEMENTED | Adopt a canonical grounding procedure in project discovery, architecture, planning and research; destination `.devkit/skills/project-discovery.md` plus an optional `.devkit/skills/research-first.md`. |
| Quality gates | V10 quality-gates YAML and workflow validation | Eight machine gates, CI enforcement and no-loosen rule | IMPLEMENTED / PARTIALLY IMPLEMENTED | Compare and strengthen existing gate definitions. GodMode should not override project-detected commands or approval waivers. |
| Merge and release landing | V10 deployment/release workflows and merge approval | Exact merge/PR/keep/abandon menu, typed abandonment confirmation and worktree cleanup | PARTIALLY IMPLEMENTED | Add landing-path and destructive-confirmation details to `.devkit/workflows/release.md`, `.devkit/workflows/deployment.md` and merge/release automation. |
| GitHub hooks and plugin mechanics | V10 GitHub adapter has instructions/skills/prompts but no lifecycle hooks | Claude session/prompt hooks, Cursor session hook and plugin manifests | OPTIONAL / UNVERIFIED | Do not copy hook scripts. Future optional Copilot/Kiro hooks need separate runtime tests and explicit owner approval. |

### GodMode duplicate and missing conclusions

Direct duplicates or overlapping behavior:

- requirements/specification and builder review;
- task decomposition and acceptance criteria;
- test-first and automated testing;
- code review and security review;
- quality gate inventory;
- evidence-based completion;
- project/context memory;
- worktree and parallel execution concepts;
- skill authoring and strict validation.

GodMode complement where V10 is incomplete:

- ground every current external fact;
- choose direct/inline/delegated/parallel/team by measured need;
- name model/effort and cost by dispatch;
- require a fresh two-stage review after implementation;
- require a second model-family review where outside review is used;
- stop unsupported completion claims from fresh evidence;
- isolate work by worktrees and known baseline;
- bound fix attempts and escalate honestly;
- capture durable lessons with deduplication and human promotion.

GodMode capabilities not established by V10:

- automatic `rationale`-first skill routing;
- a dedicated external grounding procedure;
- a canonical per-dispatch model/effort contract;
- a Claude Stop-hook completion mechanism;
- a disk-ledger execution state with compaction recovery;
- formal reviewed branch landing and typed abandonment.

The disk-ledger and Claude Stop-hook behavior are host/mechanism-specific.
No host claim is made unless source evidence and a runtime test exist.

### Agent, hook and command compatibility

GodMode publishes 33 Markdown skills, one `code-reviewer` agent, plugin
manifests and thin harness adapters. It is MIT and has no package runtime
dependencies, but its hook and subagent behaviors depend on host APIs.

| Adapter / environment | Source evidence | V10 compatibility posture | Status |
|---|---|---|---|
| VS Code + GitHub Copilot | GodMode has `npx skills add` and a Copilot tool reference plus no VS Code/Copilot skill runtime test | Thin skill-text/adapter use is possible; lifecycle hooks and teams are unsupported | PARTIALLY IMPLEMENTED / UNVERIFIED |
| GitHub Copilot CLI | README lists Copilot CLI skills-only install; Copilot tool reference exists | Project skill files can be projected; no native bootstrap/Stop hook claimed | UNVERIFIED |
| Kiro | No Kiro manifest or Kiro tool reference is present | No compatibility evidence | UNVERIFIED |
| Claude Code | SessionStart/UserPromptSubmit hooks, plugin manifest, doctor and live acceptance evidence; stop check skill frontmatter | Strongest source alignment; no V10 runtime test | IMPLEMENTED UPSTREAM / UNVERIFIED IN V10 |
| OpenAI Codex | Codex plugin manifest and live CLI 0.163 plugin/marketplace evidence | Skills/plugin metadata can map, but subagent/MCP/approval behavior needs product-version test | PARTIALLY IMPLEMENTED / UNVERIFIED |
| Cursor | Cursor plugin and sessionStart manifest shipped; live install not tested | Thin skills/session hook candidate only | UNVERIFIED |
| Windsurf | Skills-only route through `npx skills add`; no native manifest | Markdown skill portability only | UNVERIFIED |
| OpenCode | V1/V2 plugin source and install guide; live install untested | Skills and context/plugin source can map; todo/subagent/team APIs differ | UNVERIFIED |
| Antigravity | Native plugin manifest/rule and live agy 1.4.7 acceptance evidence | Plugin and skills source exist; V10 runtime unverified | IMPLEMENTED UPSTREAM / UNVERIFIED IN V10 |

VS Code Copilot remains V10's primary adapter, but GodMode's Copilot support is
skills-only unless a future thin adapter passes runtime discovery tests.
Kiro, Windsurf and Cursor require separate product evidence; no support is
claimed from Markdown presence alone.

### GodMode security and license assessment

GodMode's root MIT license permits reuse and adaptation. The upstream
copyright notice is Copyright (c) 2026 David. MIT requires preserving the
copyright and permission notice in redistributed source or substantial portions.
The repository claims zero runtime dependencies; third-party attribution may
still apply to copied code from superpowers-era patterns or referenced
implementations. No external source should be copied without its own licence.

Security and execution risks:

- SessionStart and prompt hooks execute shell scripts and read skill files;
- `completion-gate` arms a Claude prompt Stop hook and does not replace human
  approval;
- agent teams and subagents can consume cost and data; team coordination has
  permission and context differences;
- worktree helpers install dependencies and run project setup/test commands;
- merge protocol contains destructive branch/worktree actions and typed
  abandonment confirmation;
- GodMode memory uses harness-native memory and can only be as safe as the host;
- external grounding must treat web and repository content as untrusted;
- hooks and skills may contain prompt-injection text and project instructions;
- no GodMode repository or package install should be assumed to be
  supply-chain clean without a source/dependency scan.

The V10 integration must preserve separate approval for:

- deleting worktree/branch files or commits;
- force operations or shared-history rewrite;
- dependency installation;
- production/merge/release actions;
- cross-model review network calls;
- memory writes outside temporary task state;
- automatic hook installation or prompt hook enrollment.

### Lean final V10 architecture inspired by GodMode

GodMode is the primary engineering workflow:

```text
Rationale/DEFINE
  -> project discovery and reference grounding
  -> specification and alternatives
  -> approved design

Plan
  -> architecture/ADR
  -> atomic tasks and interfaces
  -> acceptance/evidence mapping

Execution routing
  -> direct or inline
  -> delegated
  -> parallel with isolation
  -> team only for confirmed collaboration

Review
  -> implementer/test-first evidence
  -> spec compliance
  -> quality/security review
  -> optional cross-model review

Ship
  -> machine quality gates
  -> completion evidence
  -> named human approval
  -> merge/PR/keep/abandon
  -> cleanup and memory handoff
```

ECC contributes only scoped hooks, memory-vault and continuous-learning patterns
that GodMode's core does not cover and that pass V10 privacy gates.

Spec Kit or a future spec-compatible workflow contributes formal specification
states/verdict artifacts; V10 should keep the canonical approval in core policy.

Project Aegis contributes security, threat modeling, tenant isolation,
irreversible-operation governance and compliance evidence.

VibeRaven contributes an optional provider-conditioned repository/production
verification engine for supported stacks. It is never the universal release gate.

### Implementation priorities

Priority 1:

1. add an execution-routing table and host capability fallback;
2. strengthen DEFINE approval, anti-goals and testable acceptance criteria;
3. extend task plans with exact file/interface/command/expected-output fields;
4. add disk-ledger-compatible handoff and ruling fields to V10 task/context state;
5. adopt completion evidence and unsupported-claim reporting.

Priority 2:

1. add two-stage spec/quality review;
2. add optional cross-model review without write permission;
3. add project-detected worktree isolation and baseline checks;
4. add grounded reference/source recording;
5. improve knowledge capture, deduplication and human promotion.

Priority 3:

1. add bounded error recovery and fix-attempt ledgers;
2. add project skill priority/conflict declarations;
3. add Claude-only or host-approved lifecycle hooks as thin adapters;
4. add skill RED/GREEN/REFACTOR evaluation fixtures;
5. validate Copilot, Kiro, Codex, Cursor, Windsurf, OpenCode and Antigravity separately.

### Automated validation strategy

Before implementation approval:

1. validate current V10 structure and YAML configuration;
2. run source-pinned GodMode `node scripts/validate.js --ci`;
3. run GodMode hook/bin/manifest test scripts only in the disposable upstream copy,
   without lifecycle install or network access;
4. add baseline and with-skill fixtures for the primary GodMode workflows;
5. test skill trigger, no-trigger, task-routing and approval-stop scenarios;
6. test exact file ownership and parallel reconciliation in temporary worktrees;
7. test Claude Stop-hook behavior only with explicit harness approval;
8. test Copilot VS Code/Copilot CLI discovery in an installed product fixture;
9. test Kiro if a Kiro runtime is available;
10. test Codex/Cursor/OpenCode/Antigravity only at pinned product versions;
11. verify no hooks or memory writes occur without owner opt-in;
12. rerun V10 static and dynamic tests after a thin integration.

Required evidence for host support:

- exact product/interface/version;
- operating system and shell;
- installation scope;
- discovered skills/agents/hooks;
- one positive and one no-trigger fixture;
- approval and destructive-action behavior;
- source commit and package integrity;
- cost/token behavior where delegated execution is available;
- known untested capabilities.

No GodMode implementation, package install or runtime hook is approved by this audit.

## Candidate 11 - GitHub Spec Kit

### Provenance and release evidence

- Repository: [github/spec-kit](https://github.com/github/spec-kit)
- Official documentation: [GitHub Spec Kit](https://github.github.com/spec-kit/)
- Inspected main commit: `571736d35db0f0611f2faf90bc0703f2eb632670`
- CLI package: `specify-cli` version `1.5.2.dev0` in the inspected
  `pyproject.toml`
- Python requirement: 3.11+
- CLI runtime: Python/Typer; package dependencies include Typer, Rich,
  Readchar, PyYAML, Packaging, pathspec, json5, MCP, Pydantic and Lark
- License: MIT; copyright GitHub, Inc.
- Inspected repository surfaces:
  - 15 template files;
  - 18 script files;
  - 412 test files;
  - core SDD, bugfix and assessment workflows;
  - presets, first-party/community catalogs, bundles and extension catalogs;
  - Claude, Copilot, Codex, Cursor, Kiro, OpenCode, Antigravity and generic
    integration implementations.

Spec Kit is conceptually already aligned with V10 specification, plan and task
artifacts. It is not a complete V10 master orchestrator. Its core SDD process
is a structured process engine and should sit beneath GodMode orchestration,
with Aegis governance, VibeRaven verification and ECC patterns used only where
they add non-duplicated capability.

### Specify CLI architecture

The current CLI is a Python package exposing a `specify` entrypoint and
subsystems for:

- project initialization and integration setup;
- integration switching, status, upgrade and uninstall;
- artifacts and composition inventory;
- extensions, presets, workflows, workflow steps and bundles;
- component catalogs and private/air-gapped catalog sources;
- an experimental local stdio MCP server;
- runtime lifecycle events and hooks;
- manifest-aware updates and conflict detection.

The package bundles core templates, scripts, commands, first-party
extensions/workflows/presets and catalog snapshots for offline use.

### Spec Kit capability matrix

| Capability | Existing V10 evidence | Spec Kit evidence | Classification | Compatibility / exact recommendation |
|---|---|---|---|---|
| Specify CLI architecture | V10 cross-platform installer CLI and canonical core | [`pyproject.toml`](https://github.com/github/spec-kit/blob/571736d35db0f0611f2faf90bc0703f2eb632670/pyproject.toml), [`src/specify_cli/`](https://github.com/github/spec-kit/tree/571736d35db0f0611f2faf90bc0703f2eb632670/src/specify_cli) and core-pack assets | PARTIALLY IMPLEMENTED / DUPLICATED | Reuse CLI concepts and artifact management selectively, not the Spec Kit executable. Keep V10 orchestration in `.devkit/core/execution-engine.md`; future adapter work can live in `src/adapters/` or an approved integration module. |
| Spec-Driven Development | [requirements](../../.devkit/skills/requirements-engineering.md), [specification](../../.devkit/skills/specification-writing.md), [architecture](../../.devkit/skills/architecture-design.md), [new-feature](../../.devkit/workflows/new-feature.md) and task planning | Core workflow: Specify -> Plan -> Tasks -> Implement -> Converge, plus clarification and analyze/checklist phases | IMPLEMENTED / DUPLICATED | GodMode remains primary orchestrator. Preserve Spec Kit-style specification and converge semantics in V10 specification/task workflows; do not add a competing workflow engine. |
| Constitution and project principles | V10 core policy, project context, approvals and quality gates | [`constitution-template.md`](https://github.com/github/spec-kit/blob/571736d35db0f0611f2faf90bc0703f2eb632670/templates/constitution-template.md) and constitution-sync preset | DUPLICATED / PARTIALLY IMPLEMENTED | Adapt constitution reconciliation and amendment/version fields into `.devkit/memory/decisions.md`, `.devkit/core/operating-principles.md` and project configuration. Preserve V10 higher-precedence approval policy. |
| Specification and clarification | [requirements engineering](../../.devkit/skills/requirements-engineering.md), specification writing and scope approval | [`spec-template.md`](https://github.com/github/spec-kit/blob/571736d35db0f0611f2faf90bc0703f2eb632670/templates/spec-template.md), prioritized user stories, acceptance scenarios and NEEDS CLARIFICATION markers | IMPLEMENTED / DUPLICATED | Reuse independent-testable story and unresolved-marker patterns. Destination: `.devkit/skills/specification-writing.md` and `.devkit/templates/`. |
| Technical planning and architecture artifacts | [architecture design](../../.devkit/skills/architecture-design.md), ADR creation, database/API skills | [`plan-template.md`](https://github.com/github/spec-kit/blob/571736d35db0f0611f2faf90bc0703f2eb632670/templates/plan-template.md) emits summary, technical context, constitution gates, research/data/model/contracts and structure | IMPLEMENTED / PARTIALLY IMPLEMENTED | Strengthen V10 plans with cross-artifact paths and constitution re-check fields. Destination: `.devkit/skills/architecture-design.md`, `.devkit/skills/adr-creation.md` and `.devkit/workflows/architecture-review.md`. |
| Dependency-aware task generation | [task management](../../.devkit/core/task-management.md), execution engine and workflow dependencies | [`tasks-template.md`](https://github.com/github/spec-kit/blob/571736d35db0f0611f2faf90bc0703f2eb632670/templates/tasks-template.md) has setup/foundation/story/polish phases, `[P]` tags, user-story IDs and dependency order | IMPLEMENTED / DUPLICATED | Preserve task IDs, dependency, exact path and acceptance mappings. Enhance `.devkit/core/task-management.md` with Spec Kit-style story checkpoint fields, not a second task engine. |
| Implementation and convergence | V10 execution, testing and evidence management | Core workflow implements tasks and converges until `Converged`; workflow gate reviews spec and plan before tasks | PARTIALLY IMPLEMENTED | Adopt convergence reports and unresolved-gap classes into `.devkit/core/execution-engine.md`, `.devkit/workflows/new-feature.md` and evidence-management templates. |
| Bug-fixing extension | [bug fix workflow](../../.devkit/workflows/bug-fix.md), debugging and fault-diagnosis skills | [`bugfix/workflow.yml`](https://github.com/github/spec-kit/blob/571736d35db0f0611f2faf90bc0703f2eb632670/workflows/bugfix/workflow.yml), assess/fix/test commands and verified/partial/failed verdict | DUPLICATED / PARTIALLY IMPLEMENTED | Reuse the bug evidence verdict and assessment gate as an enhancement to V10 bug-fix workflow; do not install the separate extension by default. |
| Idea-assessment extension | V10 product/research/requirements evidence; no dedicated go/clarify/stop process | [`assess/workflow.yml`](https://github.com/github/spec-kit/blob/571736d35db0f0611f2faf90bc0703f2eb632670/workflows/assess/workflow.yml), intake/research/define/shape/decide with verdict gate | PARTIALLY IMPLEMENTED / OPTIONAL | Add a future `.devkit/workflows/idea-assessment.md` only if approved. Reuse no implementation handoff unless the verdict is go. |
| Extensions | V10 optional modules/skills and agent adapters | Extension manifests, commands, hooks, runtime events, priority, disable/remove/update, versioned downloads | PARTIALLY IMPLEMENTED / OPTIONAL | Reuse catalog and source-trust concepts only. Add under `.devkit/config/module-registry.yaml`, optional adapters and project profile; never auto-run community extensions. |
| Presets | V10 project configuration and skill registry | Preset catalog, templates/commands/terminology/constitution overlays and project-local overrides | PARTIALLY IMPLEMENTED / OPTIONAL | Project profiles may act as a preset mechanism. Destination: `.devkit/config/toolkit.yaml`, `.devkit/config/module-registry.yaml`, and project-specific memory. |
| Workflows and workflow steps | V10 lifecycle workflows and execution engine | Typed workflow YAML, workflow steps, overlays, custom step packages and resumable run state | PARTIALLY IMPLEMENTED | Reuse workflow schema concepts without making Spec Kit the universal runtime. Destinations: `.devkit/core/execution-engine.md`, `.devkit/workflows/` and a machine-readable workflow schema only if approved. |
| Bundles and component catalogs | V10 installer manifests/module registry and skill catalog | Versioned bundle manifests/catalog snapshots and discovery/install/update behavior | PARTIALLY IMPLEMENTED / OPTIONAL | Reuse manifest/version/conflict patterns in V10 installer registry. Community bundles remain discovery-only until source and license validation. |
| Agent integration and switching | V10 adapter compatibility and Copilot/VS Code first adapter | 43 integration options, Copilot/Claude/Codex/Cursor/Kiro/OpenCode/Antigravity mapping, multi-install and switch/use operations | PARTIALLY IMPLEMENTED / UNVERIFIED | Reuse thin skill/command projections. Runtime support requires product/version tests. Shared `.specify/` artifacts must not replace V10 canonical content. |
| Existing-project adoption | V10 existing-project workflow and project detection | Existing-project guide initializes in place and bounded first change; upgrade protects specs/plans/constitution/source and detects managed edits | IMPLEMENTED / PARTIALLY IMPLEMENTED | Reuse brownfield baseline and manifest-aware upgrade controls in V10 installer/adoption. Destination: `.devkit/workflows/existing-project.md`, `src/engine/` and `docs/`. |
| MCP support | V10 AI agent/MCP skill and no default MCP runtime | Experimental local stdio server lists/executes only version, artifact and workflow commands; no mutation/install/workflow execution | OPTIONAL / UNVERIFIED | MCP is useful only for read-only artifact/workflow discovery. No MCP mutation or workflow dispatch. Destination: future adapter or a thin MCP read surface, not the V10 core. |
| Quality gates and artifact validation | V10 quality-gates YAML, static validation and evidence management | Constitution gates, analysis/checklist/convergence, workflow gate verdicts and CLI artifact inventory | IMPLEMENTED / PARTIALLY IMPLEMENTED | Add machine-readable spec/plan/task consistency evidence to V10 quality gates. Preserve unknown/blocked/skipped/waived result semantics. |

### Compatibility matrix

| Environment | Spec Kit source evidence | V10 posture | Status |
|---|---|---|---|
| VS Code + GitHub Copilot | Default `.github/skills/speckit-*/SKILL.md`; commands layout also installs `.github/agents/*.agent.md` and `.github/prompts/*.prompt.md`; native hooks supported | V10 already has Copilot `.github/skills/` and prompt/agent surfaces | PARTIALLY IMPLEMENTED / runtime UNVERIFIED |
| Copilot CLI | Workflow dispatch and agent selection are source-implemented; `--yolo` default can be disabled | V10 has no Copilot CLI workflow runtime claim | UNVERIFIED |
| Kiro CLI | Kiro prompts under `.kiro/prompts/`; workflow dispatch and prompt argument behavior documented | V10 Kiro adapter not implemented | UNVERIFIED |
| Claude Code | `.claude/skills/` and native lifecycle event mapping; workflow dispatch through `claude -p` | V10 canonical content exists; no Claude runtime test | UNVERIFIED |
| OpenAI Codex | `.agents/skills/` skills, `.codex/config.toml` events and `codex exec` workflow dispatch | V10 Codex adapter planning only | UNVERIFIED |
| Cursor | `.cursor/skills/` and `.cursor/hooks.json`; headless CLI dispatch has force/approve/MCP flags | V10 Cursor adapter planning only | UNVERIFIED |
| Windsurf | Spec Kit generic/other integration or external adapter may be required | V10 Windsurf adapter planning only | UNVERIFIED |
| OpenCode | `.opencode/commands/` and TS-plugin event mapping; 1.x/2.x differences require host-specific testing | V10 OpenCode adapter planning only | UNVERIFIED |
| Antigravity | `.agents/skills/` with Antigravity integration key `agy`; requires CLI/IDE version and workflow dispatch options | V10 Antigravity adapter planning only | UNVERIFIED |

Headless workflow dispatch is more sensitive than IDE skill installation.
In particular, Copilot defaults to `--yolo`, Cursor may add
`--trust --approve-mcps --force`, and Antigravity has a separately opt-in
dangerous permission switch. These behaviors must not be inherited by V10
without explicit approval.

### Spec Kit MCP and extension trust

The MCP server is experimental, stdio-only and local. It exposes:

- version information;
- paginated artifact inventory/info;
- workflow registry listing;
- a generic `specify version --json` operation.

It does not expose installation, update, workflow execution or confirmation
operations. MCP argument/schema validation, 1 MiB response limits and
project/file policy checks are useful patterns but do not provide an OS sandbox.

Extensions and workflows can add commands, hooks and shell tasks. Community
catalog entries are discovery data, not audits or endorsements. Spec Kit
requires HTTPS for URL installs, warns for untrusted direct URLs and has
catalog `install_allowed`/priority behavior. The V10 review must still inspect:

- extension source commit and archive provenance;
- root and nested licences;
- shell scripts and executable hooks;
- network endpoints and credentials;
- local file writes and lifecycle events;
- update/remove/rollback behavior;
- host permission mapping;
- dependencies and package-lock/provenance if present.

No community extension, preset, workflow, workflow step or bundle is approved
by this audit.

### Existing-project and upgrade behavior

Spec Kit's existing-project guide correctly recommends a reviewable baseline,
constitution evidence, bounded first-change adoption and retained artifacts.
The upgrade path distinguishes:

- manifest-aware integration upgrade;
- managed shared scripts/templates;
- extension update;
- fallback `init --here --force`;
- local edit detection and `--force` overwrite behavior.

This is compatible with V10 repository-state and ownership rules. V10 should
retain:

- baseline and worktree/branch review;
- no source rewrite from code-based adoption;
- constitution as a reviewable project artifact;
- modification detection before generated-file overwrite;
- no fallback force update without owner approval;
- retained specification/plan/task/source/history on upgrade.

### Spec Kit lean integration recommendation

Spec Kit's main reusable contribution is structured specification content,
not a second runtime. Recommended V10 adoption:

1. Make Spec Kit-style specification and task decomposition available as an
   optional process profile under GodMode/DEFINE and PLAN.
2. Add constitution-reconciliation fields to V10 project memory and project
   principles.
3. Improve specification, plan, task and converge consistency gates.
4. Use Spec Kit artifact/version concepts for an optional adapter manifest.
5. Use bug-assess/fix/test verdicts for V10 bug-fix workflow only.
6. Use idea-assessment only as a separate optional discovery workflow.
7. Keep community extensions/presets/workflows/bundles out of the default.
8. Keep MCP read-only and experimental.
9. Preserve GodMode routing and review, Aegis governance, VibeRaven verification
   and ECC opt-in memory/hook patterns.

No Spec Kit package, CLI, community component or MCP server is approved for
installation or execution by this audit.

### Spec Kit license and dependencies

Spec Kit is MIT and permits reuse subject to preserving GitHub, Inc.'s
copyright and permission notice.

Dependencies in `pyproject.toml` require Python 3.11+ and package
manifest/lock/provenance review for any future reuse or installer. MCP support
is experimental and uses a local stdio server. Shell and PowerShell scripts,
event hooks and workflow steps have execution authority and are not merely
documentation.

Before reuse:

- preserve MIT attribution;
- source-pin the CLI/extension version and commit;
- review lifecycle, download and subprocess code;
- check PyPI/git provenance and transitive dependencies;
- reject community components without source/license/security evidence;
- never run community hooks or shell tasks as a default install;
- keep agent-specific and process-specific assets as adapter projections.

### Spec Kit validation strategy

Before implementation approval:

1. run V10 static structure and YAML validation;
2. validate an installed Spec Kit release in a disposable Python 3.11+ fixture;
3. test `specify init` in skills and commands layouts;
4. test Copilot, Codex, Claude, Cursor, Kiro, OpenCode and Antigravity static
   file placement separately;
5. test workflow gate approval/reject and no partial success fallback;
6. test existing-project adoption in a dirty repository fixture;
7. test integration upgrade with modified managed files and with `--force`;
8. test constitution/spec/plan/tasks/converge artifact consistency;
9. test MCP stdio tools, schema validation and 1 MiB response limit;
10. test community catalog discovery without installation;
11. test direct/community extension archives in a read-only security review;
12. rerun V10 tests and verify existing workflows remain unchanged.

Host-support evidence must include product/interface/version, operating
system, shell, managed file placement, invocation syntax, workflow dispatch
permission behavior and known untested capabilities.

No Spec Kit implementation or runtime validation is claimed by this audit.

## Candidate 12 - mini-SWE-agent v2

### Audit provenance and V6 capability history

- User scope: [SWE-agent/mini-swe-agent](https://github.com/SWE-agent/mini-swe-agent)
- Inspection date: 2027-01-01
- Current upstream branch evidence: `main`
- Verified release: `v3.1.0`, published 2026-12-18
- Verified main commit: `eea7bc9f9c5eed05a176203c4eb8734c95d26e1e`
- Upstream Python requirement: Python 3.10+
- Upstream package license: MIT
- Upstream implementation status: Alpha in package metadata

mini-SWE-agent was already included in the V6 evolution of this repository.
The repository's consolidated audit retains mini-SWE-agent in scope, but no
pre-existing dedicated V6 mini-SWE-agent implementation, pinned commit,
license review, or runtime evidence was found in the V10 working tree. This
audit therefore replaces the old high-level V6 memory with a source-pinned
v2/3-era assessment; it does not claim that the earlier V6 architecture is
directly preserved in implementation.

### Current upstream v2 implementation

The current project is a Python package with a small `DefaultAgent`,
`LitellmModel`, environment abstraction, Typer CLI, Python API, trajectory
serialization and benchmark runners. The design deliberately gives the model
only one operational primitive: bash. The action loop:

1. sends system and task messages;
2. asks the model for an action;
3. parses bash actions;
4. executes each action in the selected environment;
5. adds the observation to linear history;
6. repeats until submission or a terminating limit/error.

The implementation has no persistent shell session. Each action is an
independent subprocess call, with environment implementations substituting
local, Docker, Singularity/Apptainer or optional sandbox execution.

The current default CLI is interactive and starts in confirmation mode unless
`-y/--yolo` is selected. It supports confirm, yolo and human modes, exit
confirmation, `/c`, `/y`, `/u` interaction, `Ctrl+C` interruption and cost
limits. The upstream API example constructs `DefaultAgent(LitellmModel(...),
LocalEnvironment())` and calls `run(task)`.

### Capability coverage matrix

| Capability | Upstream v2 evidence | V10 evidence | Assessment | Recommended integration |
|---|---|---|---|---|
| Minimal autonomous coding-agent architecture | ~100-line agent shape, bash-only action model, linear history | Canonical orchestrator/execution engine and specialist roles | COMPLEMENTARY, NOT A REPLACEMENT | Use upstream as an optional bounded issue engine; V10 remains master orchestrator |
| GitHub issue resolution | README and issue/benchmark-oriented CLI describe solving GitHub issues | Bug-fix workflow and issue-linked evidence; no mini-SWE runtime | UPSTREAM-SUPPORTED / V10 NOT IMPLEMENTED | Optional CLI/API adapter only after sandbox and approval profile |
| Local repository bug fixing | `LocalEnvironment` executes bash in local cwd and returns observations | Debugging/repair, bug-fix, code-review and testing workflows | DUPLICATED PARTIALLY / HIGH RISK LOCALLY | Never use local mode for an unreviewed write-capable run; default to isolated clone/worktree |
| Bash interaction | Model emits bash tool calls; model text can use a bash code/action format | process.run permission is review-required | UPSTREAM NATIVE / V10 GOVERNED | Maintain V10 command allowlist and approval outside mini-SWE before execution |
| LiteLLM/provider abstraction | `LitellmModel` delegates to LiteLLM, cost tracking, tool-call/text endpoints and model registry | AI model-adaptation and AI agent/MCP skills; no registered provider implementation | COMPLEMENTARY | Thin provider configuration adapter; pin/validate LiteLLM and provider packages |
| Local execution environments | `LocalEnvironment` uses `subprocess.Popen(shell=True)` and host environment | No dedicated local sandbox implementation in V10 | UNSAFE AS DEFAULT | Permitted only in disposable/bounded worktree with host permission and no secret access |
| Docker and Podman isolation | Docker environment uses `docker run`, `docker exec`, container timeout and cleanup | Container guidance exists in docs but no mini-SWE runtime adapter | OPTIONAL / NOT RUNTIME-VERIFIED | Docker is the preferred first sandbox; set Podman executable and test separately |
| Other sandbox environments | Singularity/Apptainer, Bubblewrap, Contree and SWE-ReX/Modal extras exist | No equivalent canonical sandbox registry | OPTIONAL / HOST-SPECIFIC | Bubblewrap Linux-only/experimental; no Windows or generic host claim |
| Execution limits | step, cost, wall-clock and consecutive-format limits; global model retry limit | Task/workflow stop conditions and loop limits | COMPLEMENTARY | Translate limits to V10 task budget fields and enforce independently |
| Linear history and reproducibility | Every message/action/observation is appended; context compacting is configurable | Evidence/task handoff records exist | STRONG UPSTREAM / V10 PARTIAL | Preserve trajectory plus a V10 evidence record and source commit/config hash |
| Trajectory logging/debugging | JSON trajectory, raw model response, cost, timestamp, submission and inspector | Evidence-management and debugging workflows | COMPLEMENTARY | Retain redacted trajectory; never treat the final patch as evidence alone |
| Python API and CLI | `mini`, `mini-extra`, benchmark runners and `DefaultAgent.run()` | Cross-platform Node installer and canonical Markdown; no Python integration runtime | COMPATIBILITY OPTION | Project-specific Python adapter or CLI orchestration; no direct host assumption |
| SWE-bench evaluation | Batch/single runners, Docker/Singularity, subsets/slices, workers, preds and evaluator paths | Automated testing/evaluation skills; no SWE-bench harness | UPSTREAM-IMPLEMENTED / OPTIONAL | Use only in benchmark fixtures; do not report SWE-bench scores as project quality |
| Failure handling/retries | Tenacity exponential retry; abort exceptions; format-error count; user interruption; explicit exit status | Execution stop/failure policy and evidence states | COMPLEMENTARY | Separate transient model retries from command repair retries; never retry destructive writes blindly |
| Test execution/evidence | Agent executes tests only as bash commands; upstream has pytest/ruff source tests | test, build, lint and security gates plus independent QA | DUPLICATED / QA MUST REMAIN SEPARATE | Agent may run bounded tests; independent QA validates patch and evidence |

### Agent and model interface

`LitellmModel` declares Bash tool calls and may also parse text/tool-call
responses. It supports LiteLLM provider routing, model registries, cost
tracking, OpenAI-compatible models and several provider-specific response
features. The upstream README also identifies OpenRouter and Portkey gateways.
The repository source is evidence of those interfaces, not evidence that V10
has an operating provider, credential, gateway or account.

V10 should expose provider/model settings only through an approved adapter
profile. Required fields are provider/model, API endpoint or gateway, cost and
retry budget, context window, key source name, network scope and telemetry
destination. Never copy environment dumps or secret values into YAML,
trajectories or evidence.

### Sandbox and security analysis

The upstream implementations are execution backends, not a complete security
policy:

- `LocalEnvironment` has a configurable working directory, host environment
  merge, shell timeout and process-group handling. It provides no filesystem
  allowlist, network isolation, privilege reduction, secret filtering or
  resource quota. It is not a secure sandbox.
- `DockerEnvironment` creates an isolated container, but default
  configuration does not prove read-only mounts, network isolation, CPU/memory
  limits, no-new-privileges settings, user identity, dropped capabilities or
  host filesystem restrictions. Docker daemon/socket access is privileged.
- Forwarded environment variables and a writable host checkout can expose
  secrets or allow host mutation. The upstream environment model does not
  enforce V10's secret/network deny rules.
- Bubblewrap is Linux-only and upstream-marked experimental. It is useful only
  as an additional OS-boundary mechanism after explicit profile review.
- Singularity/Apptainer and Contree/SWE-ReX/Modal variants require their own
  isolation, credentials, network and dependency review.
- The Docker/Singularity architecture does not automatically prevent
  destructive shell commands, package installation, Git rewrites, external
  writes or network access. Command policy must remain outside the agent.
- `timeout` and `container_timeout` provide only time bounds. CPU, memory,
  disk, process, PID and network limits require explicit runtime configuration.
- Interactive confirmation is advisory in the upstream CLI and must not be
  represented as authorization. V10 approval is required for each risk class.

Minimum integration controls:

1. run from a fresh clone or disposable worktree;
2. mount only the task-owned repository subtree;
3. use a dedicated non-root container user and read-only base image where
   feasible;
4. set CPU, memory, process, output, disk and wall-time limits;
5. disable or explicitly proxy external network access;
6. use no host credentials, SSH keys or secret-bearing environment variables;
7. deny privilege escalation, Docker socket exposure, host mounts and privileged
   containers;
8. use a pre-run diff and post-run diff gate;
9. require approval before package installation or dependency lock changes;
10. require approval before Git commit, push, merge, release or deployment;
11. stop on `rm -rf`, history rewrite, broad path deletion or production target;
12. preserve unrelated worktree edits and make rollback a task-owned patch.

Human approval is mandatory for commit, merge, push and deployment. mini-SWE-agent
must never perform autonomous production deployment.

### Duplicate and integration boundary analysis

mini-SWE-agent does not duplicate V10's master orchestration:

- GodMode remains the master orchestration discipline, but V10 currently has
  no verified host-native GodMode runtime; its implementation evidence is
  canonical workflows, execution engine, task management and quality gates.
- Spec Kit-style requirements/plans/tasks belong in V10 specification and task
  artifacts; mini-SWE-agent receives a bounded task, not a competing workflow.
- Project Aegis patterns belong in security threat-modeling and approval
  controls; mini-SWE-agent is not permitted to broaden them.
- Independent QA and code review remain separate from the repair agent.
- VibeRaven is optional provider/stack verification and must not be delegated
  to mini-SWE-agent as an implicit production gate.

Recommended architecture:

```text
Human issue/owner
  -> Spec Kit-style requirement/spec/task artifact
  -> GodMode/V10 master orchestration
  -> Project Aegis scope, permissions and sandbox policy
  -> optional mini-SWE-agent bounded repair engine
  -> diff snapshot, bounded test evidence and trajectory
  -> independent QA/code/security review
  -> VibeRaven applicable checks
  -> human commit/merge/deployment approval
```

Do not make mini-SWE-agent mandatory for every project. Do not route all shell
execution through it. Do not add another agent registry, task engine or release
engine under the mini-SWE package.

### Recommended exact file paths

No implementation change is authorized by this audit. If separately approved,
the first integration should be:

- `.devkit/skills/mini-swe-agent-repair.md`: thin canonical skill defining
  entry criteria, bounded task contract, prohibited actions and evidence.
- `.devkit/workflows/issue-resolution.md`: optional issue-to-patch workflow
  composed with debugging, testing, code review and approval gates.
- `.devkit/config/mini-swe-agent.yaml` or a module-profile entry: provider,
  environment, limits, mount/network policy and pinned upstream version.
- `.devkit/config/permissions.yaml`: add no broad mini-SWE permission override;
  profile rules must remain narrower than existing deny/approval defaults.
- `src/adapters/mini-swe-agent.ts` or a host-neutral existing installer module:
  only if CLI/API orchestration is approved; do not vendor upstream runtime.
- `src/adapters/mini-swe-agent-config.ts`: config validation and dry-run preview.
- `tests/adapters/mini-swe-agent.test.mjs` or the repository's selected test
  runner: static placement, config, redaction and deny-policy tests.
- `tests/fixtures/mini-swe-agent/`: disposable repository fixtures and synthetic
  issue/trajectory fixtures without real credentials or production targets.
- `docs/integrations/MINI-SWE-AGENT-INTEGRATION.md`: concrete setup and
  support matrix after runtime validation.
- `docs/validation/mini-swe-agent-validation.md`: versioned runtime evidence.
- `.github/skills/mini-swe-agent/SKILL.md`: optional VS Code projection only
  after canonical skill and runtime review.

Do not add upstream source, scripts or dependencies until package/dependency
approval is separately recorded.

### Agent/model compatibility

| Target | Evidence | Current V10 posture |
|---|---|---|
| VS Code + GitHub Copilot | Copilot/V10 surfaces are documented; mini-SWE upstream provides a CLI/Python API, not a Copilot-native integration | UNVERIFIED; possible CLI/API orchestration or future projected skill, no native mini-SWE runtime claim |
| Kiro | No mini-SWE-specific upstream or V10 Kiro implementation evidence | UNVERIFIED / manual CLI/API orchestration only |
| Claude Code | mini-SWE upstream is not native Claude Code; it can be invoked externally | UNVERIFIED / external CLI orchestration only |
| OpenAI Codex | mini-SWE upstream is not native Codex; it can run as a separate Python/CLI process | UNVERIFIED / external CLI/API orchestration only |
| Cursor | mini-SWE upstream is not native Cursor; no V10 Cursor runtime evidence | UNVERIFIED / external CLI/API orchestration only |
| OpenCode | No native mini-SWE adapter or V10 runtime evidence found | UNVERIFIED / external CLI/API orchestration only |
| Generic model APIs/gateways | LiteLLM is the direct upstream provider abstraction | POSSIBLE IF LICENSED/CONFIGURED; provider credentials and gateway behavior remain unverified |

`Native` integration means a host exposes and enforces the mini-SWE agent or
specific V10 policy. `CLI/API orchestration` means V10 launches a reviewed
binary/process or Python API and consumes bounded output. No native host
compatibility is claimed solely from portable Markdown.

### Testing and validation strategy

Before any implementation approval:

1. validate the upstream source commit and release provenance;
2. review and pin the Python package plus LiteLLM/OpenAI/transitive dependencies;
3. run V10 static structure/YAML and secret checks;
4. test `LocalEnvironment` in a disposable worktree and prove it is not used
   as a sandbox by default;
5. test Docker and Podman with pinned images, read-only source mounts,
   no host credentials, network isolation and CPU/memory/PID/disk limits;
6. test Bubblewrap and Singularity only on supported hosts with explicit
   isolated fixtures;
7. test interactive confirm, human, yolo and `Ctrl+C` behavior;
8. test step, cost, wall-time, format-error and global retry limits;
9. test model, authentication, provider and network failures;
10. test secret-bearing fixture rejection and redacted trajectory output;
11. test destructive command blocking, dependency-install approval and
    repository-history protection;
12. test Git diff/rollback, unrelated-worktree-edit preservation and no commit;
13. test independent QA red/green regression behavior and evidence reporting;
14. test SWE-bench batch/single only in an approved benchmark fixture;
15. test Python API and CLI under each host, shell and operating system;
16. rerun repository validation/tests and verify no implementation file changed.

No upstream SWE-bench score should be accepted as evidence of local bug-fix
quality, and no unit-test pass should replace independent QA or security review.

### Failure handling and retry policy

Upstream model retries use Tenacity with exponential wait and a configurable
attempt count, defaulting to ten attempts. Authentication, unsupported
parameters, missing model, permission and context-window errors are abort
exceptions. Format errors count separately and stop after three consecutive
errors by default. Step/cost/wall-time limits terminate through explicit exit
statuses and trajectories should be saved. Interactive limits can prompt for
more budget only in an interactive terminal; unattended runs stop cleanly.

V10 should add an independent policy layer:

- model/API transient retry: bounded, logged and provider-neutral;
- format-error retry: bounded and counted separately;
- command retry: only for transient infrastructure failures;
- repair hypothesis retry: at most the existing V10 three-round debugging
  limit before reporting blocked;
- no automatic retry for destructive, external-write, secret, dependency,
  commit, merge or deployment actions;
- retry budgets must be additive and conservative, not cumulative;
- every exhausted retry becomes `failed` or `blocked` evidence, never pass.

### License and dependency review

mini-SWE-agent is MIT. Reuse or redistribution requires preserving the
upstream copyright and permission notice from `LICENSE.md`. Python package
metadata also declares dependencies including LiteLLM, Tenacity, Pydantic,
Typer, Rich, Textual, Datasets and OpenAI; optional extras add SWE-ReX, Modal,
Boto3, Contree and development/documentation packages.

Before adoption:

- source-pin the exact commit/tag and package hash;
- review LiteLLM and OpenAI transitive dependency/license changes;
- run dependency and vulnerability review;
- review lifecycle hooks and optional extras; do not install `full` by default;
- review hosted gateway terms, retention, telemetry and model endpoint use;
- review Docker/Podman/Singularity/Apptainer/Contree/Modal terms separately;
- preserve upstream notices for copied source or substantial adapted text;
- reject any community wrapper or plugin that lacks source/license evidence;
- never treat a package registry result as security approval.

### mini-SWE-agent decision

**Decision: Optional, source-pinned issue-resolution engine.**

It is suitable as a thin V10 execution adapter for bounded coding issues only
after isolation, command, network, secret and approval controls are validated.
It is not a replacement for GodMode, Spec Kit, Project Aegis, VibeRaven,
independent QA or V10 orchestration. No package installation, runtime
integration or implementation file change is approved by this audit.

## Candidate 13 - MotionSites

### Provenance and inspected release evidence

- Public source: [MotionSites](https://www.motionsites.ai/)
- Official free repository:
  [Motionsites-AI/claude-skill](https://github.com/Motionsites-AI/claude-skill)
- Inspected main commit: `325d8ba22464cd21de405968d17f7bf1e4ab22ac`
- Verified release: `v3.2.0`, published 2026-12-28
- Repository description: four skills and 39 design references/prompts
- Inspected repository license: mixed: MIT for most code and specified skill
  content; Web Builder `examples` prompts and referenced `media` are copyright
  MotionSites and may not be resold or redistributed as a collection
- Inspection date: 2027-01-01

The public library exposes website categories, landing pages, section
templates, dashboards, 3D and interactive references, scrolling stories,
animated backgrounds and an AI Studio workflow. The repository provides
Claude plugin/skill files, full build prompts for a curated subset, 76
animated-background references and technique recipes. It is not evidence of
a complete V10 design system or a tested browser implementation pipeline.

### MotionSites capability matrix

| Capability | Upstream/public evidence | Existing V10 evidence | Assessment | Recommended posture |
|---|---|---|---|---|
| Design discovery | Category pages for real estate, food, portfolios, automotive, 3D, ecommerce, travel, health, finance, SaaS, agencies, AI, landing pages, sections and dashboards | UI/UX Designer, UI/UX implementation, project discovery and architecture/review workflows | EXTERNAL REFERENCE / DUPLICATION LOW | Use category-filtered reference discovery only; never replace project and user research |
| Reference selection | Named design entries and live previews across landing, dashboard and app categories | V10 UI/UX and frontend skills; no dedicated visual-reference manifest | COMPLEMENTARY | Preserve source URL/commit, art-direction rationale and permitted reuse terms |
| Brand and art direction | Product pages show cinematic, editorial, spatial and product-led styles | V10 UI/UX skill requires accepted design and user-flow decisions | COMPLEMENTARY | Generate project-specific moodboards and brand constraints; do not clone an upstream composition |
| Typography and color | Web Builder skill advertises numeric taste rules for type, spacing, colour and timing | V10 has UI/UX guidance but no evidenced universal token system | PARTIALLY IMPLEMENTED | Extract principles and create V10 project tokens; do not copy the upstream prompt as canonical policy |
| Layout and spacing | Landing, section and dashboard templates provide composition examples | Frontend/UI skills and existing project component conventions | COMPLEMENTARY | Map approved patterns to semantic components and responsive rules |
| Landing pages | Public landing-page library and Web Builder skill | V10 UI/UX, frontend and code-review workflows | COMPLEMENTARY / CONTENT-RISK | Use as inspiration; verify copy, legal, conversion and accessibility behavior independently |
| Dashboard/app designs | Public dashboard category and app-oriented design examples | V10 UI/UX and frontend patterns; no dedicated dashboard visual system | COMPLEMENTARY | Prefer task density, data semantics and keyboard workflows over cinematic treatment |
| 3D and scroll motion | Dedicated 3D and cinematic-scroll skills; scroll, live 3D, particles and scene examples | V10 UI/UX and frontend skills do not establish a motion library | OPTIONAL / HOST-SPECIFIC | Integrate only by project acceptance criteria and a proven performance/accessibility budget |
| Animated backgrounds | Public 76-background claim in the free skill and a dedicated backgrounds page | V10 has no canonical background asset or playback policy | OPTIONAL / LICENSE-SENSITIVE | Never vendor paid media; prefer project-owned CSS/SVG/video under reviewed terms |
| MotionSites Studio | `$89/month` AI studio customization and launch workflow; exports only after 12 monthly payments | V10 does not provide hosted website generation or launch authority | COMMERCIAL EXTERNAL SERVICE | Exclude as a runtime service; no production launch or code export claim |
| MCP | Public MCP endpoint `studio.motionsites.ai/api/mcp`; Claude custom connector setup; Claude, Claude Code, Cursor and Codex listed | V10 AI agent/MCP and agent-adapter controls; no tested MotionSites MCP | OPTIONAL / UNVERIFIED | Read-only reference search candidate only; require runtime/auth/privacy test before use |
| Prompt generation | Curated design prompts, section prompts and Prompt mode for Lovable, Bolt, v0, Cursor, Manus, AI Studio and Kimi | V10 specification, requirement and UI/UX skills generate canonical artifacts | COMPLEMENTARY | Adapt prompt intent to V10 requirements/design specs; do not distribute upstream prompts |
| Screenshot/visual QA | Web Builder README claims screenshot review and Playwright, optionally used for Chromium | V10 testing workflow and browser QA are not declared in repository evidence | PARTIALLY IMPLEMENTED / UNVERIFIED | Add project-approved browser screenshot baselines and independent visual review |
| Responsive design | Public examples imply responsive variants, but no V10/runtime evidence is claimed | Frontend/UI skills require responsive and keyboard acceptance | NOT ESTABLISHED UPSTREAM | Test declared breakpoints and real browser viewports |
| Accessibility/reduced motion | Repository does not provide an evidenced complete WCAG or reduced-motion implementation | V10 UI/UX/frontend policies require keyboard and semantic behavior | MISSING / REQUIRED | Add reduced-motion, contrast, keyboard, focus and semantic checks before motion is accepted |
| Performance | Technique recipes exist, but upstream claims do not define project budgets | V10 no measured visual-performance gate was found | MISSING / REQUIRED | Measure JS, media, LCP/CLS/INP or project-selected equivalents before approval |

### Taste Skill overlap and role split

Taste Skill is the closest existing V10 candidate for design judgment.
The repository audit previously identified `taste-skill`,
`design-taste-frontend` and `taste-copywriting`, with overlap in UI/UX,
frontend engineering, code review and testing.

The intended role split is:

- MotionSites: external, optional reference catalogue and prompt inspiration;
- Taste Skill: concise design-quality/refinement and copywriting practice;
- V10 UI/UX Engine: owns requirements, visual decisions, design-system tokens,
  responsive behavior, accessibility, implementation and verification.

Do not merge MotionSites and Taste into a new competing design system. Do not
install both as automatic UI defaults. Either source may inform a design
brief, but the project-owned design system and acceptance criteria are
authoritative.

### MotionSites MCP and agent compatibility

The public MCP page states that it exposes prompt search and allows Claude,
Claude Code, Cursor and Codex setup. It does not establish native support for
VS Code/GitHub Copilot, Kiro or OpenCode. In VS Code, a MotionSites MCP may
only be a future manually configured external reference tool; Copilot runtime
support requires a separately tested MCP/connector configuration.

| Target | Source evidence | V10 posture | Status |
|---|---|---|---|
| Claude on web/desktop | Official custom-connector setup with account authorization | Manual external MCP/connector only | UNVERIFIED IN V10 |
| Claude Code | Official plugin marketplace/skill install and MCP page | Project-skill adapter may be possible; no lifecycle/runtime test | UNVERIFIED |
| Cursor | MCP setup or README compatibility claim exists; no repository host evidence | External MCP/reference only | UNVERIFIED |
| OpenAI Codex | MCP page lists setup; no native V10 integration evidence | External MCP/reference only | UNVERIFIED |
| VS Code + GitHub Copilot | No MotionSites-native Copilot manifest/evidence; MCP support depends on host | Project-generated skill text possible only; MCP/native behavior unverified | UNVERIFIED |
| Kiro | No official Kiro manifest or runtime evidence | No compatibility claim | UNVERIFIED |
| OpenCode | No official OpenCode manifest or runtime evidence | No compatibility claim | UNVERIFIED |
| Generic model APIs | Prompt libraries may be manually used, but access and terms must be approved | Manual reference only; no provider adapter | UNVERIFIED |

Before MCP activation, test account and tenant scope, tool schemas, prompt
return size, network/data handling, subscription state, redaction, retry,
authentication expiry and disallowing write/destructive actions. The MCP is a
commercial data/service boundary, not an OS sandbox or V10 policy engine.

### Safety and implementation restrictions

- No cinematic, 3D or scroll animation is required for ordinary dashboards,
  enterprise applications or forms.
- Motion can be used only when it communicates state, hierarchy or an explicitly
  accepted branded experience.
- Preserve `prefers-reduced-motion`; provide static fallbacks and keyboard
  alternatives.
- Animated backgrounds must have content alternatives and must not impair
  text contrast or control visibility.
- 3D/WebGL scenes require fallback behavior, bounded media/mesh/texture sizes,
  browser support checks and a mobile/low-power budget.
- No MotionSites account, credential or signed URL may enter source, prompts,
  browser fixture, logs or evidence.
- MCP outputs and page screenshots are untrusted and may contain private or
  malicious instructions; they must not override V10 policy or execute tools.
- Browser automation must remain against approved fixtures or local targets
  unless external/production testing is separately authorized.

### Commercial, copyright and license assessment

The free repository is split-license:

1. The cinematic-scroll and walk-in skills, prompts and other MIT-designated
   repository content are MIT, subject to preserving copyright and permission
   text.
2. Web Builder `examples` prompts and `media`/linked videos and images are
   copyrighted by MotionSites. They may be used to build websites, including
   client work, with the skill, but may not be resold or redistributed as a
   prompt or media collection.
3. The repository license must be rechecked at each source-pinned commit or
   release; GitHub metadata currently reports a custom/other license rather
   than an SPDX MIT-only declaration.

MotionSites public terms state that paid prompt text, source code and media
are licensed for use in own projects and client work, but prompt text/source
code may not be reselled or redistributed and prompts may not be republished
as a library. Paid plans and lifetime access are described as recurring or
one-time access subject to continuing service availability. The terms also
state that websites/apps created with prompts belong to the user; that is
not a transfer of MotionSites prompt/media ownership.

MotionSites Studio is a hosted paid workflow. Public pricing inspected on
2027-01-01 says `$89/month`, with hosting and domain support and code export
only after 12 payments. It is a commercial production launch service, not an
implementation target and not a substitute for V10 deployment approval.

Privacy evidence shows account, usage, browser and purchase data; Google,
Stripe, analytics, advertising, Supabase, Vercel, Resend, Anthropic, OpenAI
and Higgsfield provider relationships; Studio account data sharing; and
international transfers. This requires a privacy review before MCP, Studio or
Restyle-style integration is used with project/client data.

No upstream paid prompts, templates, media, source-code copies or prompt
collections may be redistributed as part of a commercial V10 product.
Attribution and third-party media/model terms must be verified before any
source or visual asset is reused.

### Recommended integration approach

MotionSites should remain an external discovery and inspiration provider.
Recommended flow:

```text
Project requirement and brand constraint
  -> V10 UI/UX discovery
  -> optional MotionSites/Taste reference search
  -> project-specific moodboard, tokens and acceptance criteria
  -> V10 frontend implementation
  -> responsive, accessibility, motion and visual QA
  -> independent review
  -> human/owner acceptance
```

Do not add MotionSites to every project. Do not use it for ordinary dashboard
design unless a measured creative requirement exists. Do not copy paid prompt
or media content into V10. Do not add Studio as an autonomous production
publisher.

### Exact proposed destination paths

No implementation change is approved by this audit. If separately approved,
future work could add:

- `.devkit/skills/design-reference-discovery.md`: provider-neutral reference
  discovery, source/license capture and project-specific adaptation rules.
- `.devkit/skills/visual-accessibility.md`: contrast, keyboard, reduced-motion,
  focus, responsive and browser-check requirements.
- `.devkit/skills/visual-qa.md`: screenshot, snapshot, layout, breakpoint,
  motion and evidence procedures.
- `.devkit/workflows/design-review.md`: reference/moodboard/acceptance/QA
  workflow only if the existing UI/UX workflow boundaries require expansion.
- `.devkit/templates/design-brief.md`: approved brand, typography, layout,
  motion, accessibility and source constraints.
- `.devkit/config/module-registry.yaml`: optional provider entry for a pinned
  MIT MIT-or-MotionSites-source metadata record; no remote runtime by default.
- `src/adapters/motionsites.ts`: read-only search/reference adapter only after
  a source/license and MCP/privacy design is approved.
- `tests/adapters/motionsites.test.mjs`: source pinning, license exclusions,
  prompt/media non-persistence, network denial and no-write behavior.
- `tests/fixtures/motionsites/`: synthetic/owned screenshots and synthetic
  reference metadata only, never paid prompt/media fixtures.
- `docs/integrations/MOTIONSITES-INTEGRATION.md`: host setup and commercial
  terms summary after runtime validation.
- `docs/validation/motionsites-validation.md`: versioned MCP and visual QA evidence.
- `.github/skills/motionsites-reference/SKILL.md`: optional thin adapter only
  after canonical skill approval and VS Code/Copilot discovery testing.

Do not vendor upstream prompts/media, add the Claude marketplace plugin,
install paid plans or configure MCP until separate implementation approval.

### Testing and validation requirements

Before any implementation or runtime integration:

1. source-pin `main` or `v3.2.0` and verify a commit digest;
2. recheck repository, skill and Web Builder media/license boundaries;
3. perform a source/dependency scan of scripts, hooks and technique recipes;
4. run V10 static structure/YAML and secret checks;
5. test reference selection without network/install access;
6. test no-copyright-content and no-paid-media export behavior;
7. test MCP schema, authentication, account/tenant scope and expiry;
8. test MCP read-only behavior and denial of write, shell or publish tools;
9. test prompt/result size limits and redacted logging;
10. test secret/privacy data rejection, including screenshots and pasted copy;
11. test project-owned responsive breakpoints, fluid layout and no overflow;
12. test keyboard/focus/ARIA/semantic structure and browser accessibility tooling;
13. test `prefers-reduced-motion`, static fallback and focus on motion states;
14. test WebGL/3D fallback and low-bandwidth/mobile behavior;
15. test visual baselines against owned fixtures across Chrome/declared browsers;
16. test animation budgets for load, JS, media, long tasks and project-chosen
    LCP/CLS/INP or equivalent metrics;
17. test Claude, Claude Code, Cursor and Codex external MCP behavior separately;
18. test VS Code/Copilot, Kiro and OpenCode only if a native/connector surface
    exists; otherwise report manual or unsupported.
19. rerun repository validation/tests and confirm no implementation file changed.

No screenshot, MCP result or upstream design example is pass evidence without
matching acceptance criteria, browser results and an independent review.

### MotionSites decision

**Decision: Optional design inspiration and prompt/reference provider.**

MotionSites may help discover visual directions and constrained techniques.
Taste Skill remains the concise refinement practice. V10 owns design-system
generation, accessibility, frontend implementation and visual verification.
No free or paid MotionSites runtime, MCP, Studio, prompt collection or media
bundle is approved for installation or implementation by this audit.

## Candidate 14 - Uiverse Galaxy

### Provenance and repository evidence

- Repository: [uiverse-io/galaxy](https://github.com/uiverse-io/galaxy)
- Inspected main commit: `adbd2adde0a299a3956ea288fb444ec01891ca41`
- Repository description: community-made UI elements made with CSS or Tailwind
- README: collection of over 3,000 unique UI elements
- Repository language: HTML
- Upstream license: MIT, copyright Uiverse.io (2023)
- Direct pull requests are explicitly ignored; submissions are curated through
  Uiverse.io
- No `package.json`, framework package manifest, `src` runtime or component
  framework structure was found in the inspected root

Galaxy is primarily a flat archive of standalone HTML/CSS snippets grouped by
category. It is source inspiration and an adaptation catalogue, not an
installable component library. The upstream README recommends browser-based
browsing on Uiverse.io rather than repository-native framework discovery.

### Existing V10 component capability evidence

V10 already contains:

- UI/UX Designer and Frontend Engineer roles;
- UI/UX implementation and frontend engineering skills;
- frontend instructions for semantic, accessible, framework-convention work;
- project-stack detection and framework-neutral frontend adaptation;
- automated testing, code review, evidence management and quality gates;
- a cross-platform installer and static validation system.

No repository evidence was found for a canonical V10 component catalog,
component manifest, Storybook/Chromatic-style visual baseline, or
framework-neutral token/component package. Existing V10 frontend work therefore
depends on project-owned components and conventions rather than a mandatory
shared runtime. Uiverse Galaxy may fill only a discovery and adaptation gap.

### Capability comparison

| Area | Uiverse evidence | V10 evidence | Assessment | Recommended posture |
|---|---|---|---|---|
| Buttons | Category archive; standalone HTML/CSS/Tailwind snippets | Frontend/UI skills and project components | CANDIDATE ONLY | Adapt selected semantic button components; never copy visual markup verbatim |
| Cards | Category archive with CSS, Tailwind and decorative variants | UI/UX/frontend project conventions | CANDIDATE ONLY | Extract content, hierarchy and interaction requirements; reject decorative-only or fixed-size markup |
| Forms | Category archive includes complete form-like markup | UI/UX error/loading/empty-state rules | REVIEW REQUIRED | Preserve native form semantics, validation and submit behavior; visual markup is not implementation |
| Inputs | Standalone input examples | Frontend/UI keyboard and state requirements | HIGH ADAPTATION RISK | Rebuild labels, errors, autocomplete, validation and disabled/read-only states |
| Checkboxes | Native checkbox plus custom visual layers in inspected samples | UI/UX and frontend semantics | ADAPTATION REQUIRED | Keep native input in DOM and accessible name; do not hide all focus states |
| Radio buttons | Standalone radio category; framework-independent markup | UI/UX and project conventions | ADAPTATION REQUIRED | Preserve fieldset/legend, native grouping and arrow-key behavior |
| Toggle switches | Native checkbox-based samples in inspected category | Frontend/UI interaction patterns | ADAPTATION REQUIRED | Rebuild as labeled checkbox or switch semantics and expose checked state |
| Notifications | Static and animated notification markup | UI/UX and testing states | ADAPTATION REQUIRED | Use project live-region/toast system; never rely on visual text alone |
| Loaders | CSS/HTML loaders with many visual treatments | Frontend loading-state guidance | REVIEW REQUIRED | Use only if reduced motion, status text and cancellation/timeout states are supported |
| Tooltips | Standalone category | UI/UX and semantic requirements | HIGH ADAPTATION RISK | Use native text/ARIA only where appropriate; support hover/focus/dismiss/escape |
| Patterns | Standalone decorative pattern CSS | UI/UX/frontend project conventions | CANDIDATE ONLY | Prefer project-owned CSS/SVG; review contrast, scaling and motion |

### Adaptation to frameworks and styling

Uiverse Galaxy snippets are not framework components:

- React/Next.js: convert a reviewed visual shell into a typed component while
  preserving server/client boundaries, native controls and framework conventions.
- Vue: use a project-native single-file component and scoped or design-token
  styles; do not transplant React or Tailwind assumptions.
- Svelte: preserve native control behavior and reactivity; convert global class
  collisions and fixed selectors.
- Angular: adapt only to project-owned Angular components/templates and
  change-detection conventions.
- Tailwind: use Tailwind only if the target project already owns Tailwind
  configuration and design tokens. Do not introduce Tailwind solely to adopt a
  snippet.
- Plain HTML/CSS: retain semantic HTML and isolate selectors; remove fixed demo
  dimensions and duplicate IDs.
- TypeScript: create explicit props, state, variant and event types; do not add
  `any` or generated unreviewed definitions.

Every adaptation must replace fixed demos, global CSS, random class names,
duplicate IDs and undeclared external assets with project-owned tokens and
component APIs. Decorative effects are optional visual layers, not behavior.

### Accessibility and quality gates

Inspected community examples show that visual appearance cannot be assumed to
represent correct semantics or accessibility:

- a sample input lacked an associated label and used a low-contrast style;
- a sample checkbox hid the native input and depended on custom layers;
- a sample toggle hid the native input and had no visible label in the snippet;
- an inspected notification used no `role`, live-region semantics or dismissal;
- several visual snippets may contain fixed widths, 1-second transitions,
  infinite animations or high-contrast assumptions.

Required adaptation gates:

1. semantic native element or documented ARIA pattern;
2. visible label and accessible name;
3. keyboard, focus, hover, pressed/checked and disabled behavior;
4. visible focus indicator and contrast for text, boundaries and states;
5. `prefers-reduced-motion` fallback and no essential motion;
6. 320px to supported desktop viewports with no overflow;
7. dark and light themes through project tokens;
8. `forced-colors` behavior where relevant;
9. screen-reader live-region policy for notifications/loaders;
10. no duplicate IDs or global style leakage;
11. explicit loading, error, empty and success states;
12. no external script or asset dependency without separate approval.

### MotionSites and Taste overlap

- MotionSites: cinematic and project-inspiration provider for complete visual
  directions, 3D, background and landing-page experiences.
- Taste Skill: visual refinement and copy/design judgment candidate.
- Uiverse Galaxy: lower-level component visual source, especially buttons,
  controls, cards, loaders and patterns.

There is no reason to combine these into one component system or copy all
three sources into a project. MotionSites influences art direction; Taste
influences visual judgment; Uiverse supplies candidate snippets that must be
rewritten, adapted and tested. V10 remains the owner of component contracts,
tokens, implementation, accessibility and visual verification.

### Security, dependency and maintainability review

Galaxy has no inherent package dependency requirement, but community snippets
are untrusted source code and may contain:

- external fonts, images or animation assets;
- unscoped CSS selectors;
- JavaScript or CDN references in future/community samples;
- fixed colors and dimensions incompatible with project themes;
- markup that does not preserve keyboard or screen-reader behavior;
- license or creator metadata that may be missing in a copied adaptation.

Treat every selected file as source to review, not as an executable dependency.
Do not run repository scripts or dynamically fetch snippets at build/runtime.
Pin the selected upstream commit and filename/creator metadata. Record a
project-local adaptation license/attribution record. Recheck creator identity
and upstream provenance if filenames or Uiverse page metadata disagree.

### Recommended integration architecture

Uiverse Galaxy should be an optional component-discovery candidate:

```text
Project requirement and design direction
  -> V10 UI/UX and frontend discovery
  -> optional Uiverse candidate search
  -> license/creator/security review
  -> project-native semantic adaptation
  -> design-token mapping
  -> framework implementation
  -> component tests and visual QA
  -> independent review
  -> human/owner acceptance
```

Do not vendor the repository or create a V10-wide 3,000-component package.
Do not make Uiverse mandatory for React, Next.js, Vue, Svelte or Angular.
Do not replace a project's existing component library or design system.
Add only curated components whose behavior, ownership and maintenance burden
are justified by requirements.

### Exact proposed destination paths

No implementation change is approved by this audit. If separately approved,
future work could add:

- `.devkit/skills/component-discovery.md`: provider-neutral UI source selection,
  adaptation criteria and license/attribution capture.
- `.devkit/skills/component-adaptation.md`: framework-neutral semantic rewrite,
  token mapping and maintainability requirements.
- `.devkit/templates/component-review.md`: candidate review fields for source,
  creator, license, behavior, accessibility and visual risk.
- `.devkit/config/module-registry.yaml`: optional source metadata entry only,
  not a runtime package or provider.
- `docs/integrations/UIVERSE-GALAXY-INTEGRATION.md`: setup, scope and source
  provenance after implementation approval.
- `docs/validation/uiverse-galaxy-validation.md`: candidate validation evidence.
- `src/adapters/uiverse-galaxy.ts`: read-only source discovery adapter only,
  if a manifest/provider is separately approved.
- `tests/adapters/uiverse-galaxy.test.mjs`: source pinning, license metadata,
  attribution, selector isolation and no-script/no-network behavior.
- `tests/fixtures/uiverse-galaxy/`: synthetic/owned component fixtures only;
  no upstream bulk archive.
- project-specific component destinations: use the existing framework design
  system and test conventions; do not add a new top-level Galaxy runtime.

No upstream HTML/CSS archive, installer, package or script is approved for
installation or copying by this audit.

### Testing and validation plan

Before any implementation or integration:

1. Pin and record the selected repository commit and exact file SHA.
2. Verify the repository/license notice and the selected sample's creator
   metadata from Uiverse.io or GitHub provenance.
3. Review HTML/CSS/JS for external resources, scripts, trackers and unsafe
   constructs; scan for secrets and network calls.
4. Rebuild the selected component in the project framework, not by embedding
   the upstream snippet unchanged.
5. Map each visual value to project design tokens or document a variance.
6. Test keyboard activation, Tab/focus order, escape/dismiss, checked/selected
   state and disabled behavior.
7. Test accessible names, descriptions, live regions and state announcements.
8. Test light/dark themes, forced colors and high-contrast modes.
9. Test 320px through project-supported breakpoints for overflow and target size.
10. Test hover/focus/pressed/error/loading/disabled/success states.
11. Test `prefers-reduced-motion` and animation suspension.
12. Measure layout shift, animation cost and long tasks for motion-heavy controls.
13. Add framework unit/component tests at the lowest reliable boundary.
14. Use visual snapshots only against approved project fixtures and declared
    browser/viewports.
15. Verify SSR/CSR/hydration behavior for React/Next.js and framework-specific
    rendering where applicable.
16. Run dependency/source checks and repository validation.
17. Re-run the same selected components after future framework or token changes.

No visual screenshot alone establishes accessibility or behavior correctness.

### License assessment

The inspected root `LICENSE` is MIT with Copyright (c) 2023 Uiverse.io.
Preserve that notice and the MIT permission text for substantial reuse or
adapted source. Community creator attribution is described as valued rather
than mandatory by the README, but V10 should preserve creator and Uiverse
provenance for every selected component to meet the user's attribution
requirement and reduce licensing ambiguity.

Before reuse:

- verify each selected file's creator metadata and source page;
- preserve Uiverse and original creator attribution in source or a provenance
  manifest;
- confirm that no external asset or embedded third-party code has a stricter
  license;
- keep repository MIT text in an adapted-source notice if required;
- reject components whose provenance or source license cannot be established;
- do not imply Uiverse or a community creator endorses V10 or project output.

### Uiverse Galaxy decision

**Decision: Optional, curated UI component discovery and adaptation library.**

Uiverse Galaxy is suitable for discovering visual component candidates for
buttons, cards, inputs, controls, notifications, loaders, tooltips and
patterns. It is not a reusable framework package and not a replacement for
the project design system or V10 frontend implementation rules. Adoption
requires per-component provenance, semantic adaptation, token mapping,
accessibility, visual QA and independent review.

## Candidate 15 - GetLayers

### Provenance and inspected public evidence

- Official website: [getlayers.ai](https://www.getlayers.ai/)
- Documentation: [GetLayers docs](https://www.getlayers.ai/docs)
- Figma integration: [GetLayers Figma](https://www.getlayers.ai/figma)
- MCP setup: [GetLayers MCP](https://www.getlayers.ai/mcp)
- Studio: [studio.getlayers.ai](https://studio.getlayers.ai/)
- Inspection date: 2027-01-01
- Public catalog evidence: 80 templates, 97 sections, 392 listed 3D scenes,
  1,816 claimed 3D entries, gradients and animated/video backgrounds
- Public tools evidence: 13 browser AI design tools plus utility listings
- Official docs evidence: Next.js source, standalone HTML prompts, responsive
  templates, SEO/Performance tabs and Figma-to-source workflow
- No GitHub repository or public package/license for the premium provider was
  inspected or treated as the governing source. GetLayers terms and plan pages
  govern commercial use.

GetLayers describes itself as a design-prompt and source library. Public
documentation separates free prompts/tools from paid premium prompts, source,
media, tuning and MCP access. Its provider interface is external and account-
bounded; V10 should not vendor, mirror or infer ownership of its catalogue.

### Existing V10 evidence

V10 already provides:

- UI/UX Designer and Frontend Engineer roles;
- UI/UX implementation and frontend engineering skills;
- project-stack detection and framework-neutral frontend instructions;
- requirements/specification, architecture, testing and code-review workflows;
- quality gates for repository validation, testing, linting, build and security;
- evidence management and honest blocked/skipped/fail reporting;
- MotionSites for external visual inspiration;
- Taste Skill for design refinement and visual judgment;
- Uiverse Galaxy for curated low-level component adaptation.

V10 has no evidenced canonical GetLayers provider manifest, design-brief to
provider adapter, visual baseline service, browser QA runner, or enforced
production performance gate. Public GetLayers performance/SEO claims are
upstream evidence, not project-specific evidence. V10 must independently
validate every implementation.

### Capability matrix

| Capability | GetLayers public evidence | V10 evidence | Assessment | Recommended posture |
|---|---|---|---|---|
| Premium website generation | Premium templates/prompts and Full Stack Next.js source | UI/UX, frontend, specification and workflows | COMPLEMENTARY / ACCOUNT-GATED | Optional search and selection provider; V10 generates the project-specific design specification |
| Full landing pages | 80 public template entries; standalone hero/full landing prompts; Next.js source | UI/UX and frontend implementation | COMPLEMENTARY | Use only after brief and art-direction approval |
| Enterprise website design | Public catalog covers SaaS, fintech, logistics and agency styles | V10 UI/UX and architecture workflows | CONTENT NOT PROVEN | Adapt patterns to trust, data, workflows and accessibility; reject visual-only enterprise imitation |
| SaaS dashboard design | SaaS templates and sections exist, but the catalog is primarily marketing-oriented | UI/UX/frontend and component candidates | PARTIAL / HIGH RISK | Prefer real task workflows and existing design systems; do not force cinematic treatment |
| 3D and WebGL experiences | Three.js scenes, shaders, live tuning and Studio scene generation | V10 has no canonical WebGL budget or 3D workflow | OPTIONAL / PERFORMANCE-SENSITIVE | Add only for accepted interaction value with fallback and low-power budgets |
| Animated backgrounds | Public animated background category and video prompts | V10 has no canonical background asset policy | OPTIONAL / LICENSE-SENSITIVE | Use free licensed/owned assets first; verify paid plan and media rights |
| Video backgrounds | Premium 4K video downloads and prompts; free backgrounds | V10 frontend and performance rules are incomplete | OPTIONAL / PERFORMANCE-SENSITIVE | Test bandwidth, poster fallback, autoplay policy and reduced motion |
| Gradients/shaders | Live animated gradients, plain WebGL, tuning and MCP tools | V10 frontend has no shader quality gate | OPTIONAL | Prefer CSS/Canvas fallbacks before WebGL; constrain animation budgets |
| AI images/video/3D | GetLayers Studio and MCP generation, credits and Studio library | V10 AI agent/MCP and AI evaluation skills; no provider runtime | PAID / PRIVACY-SENSITIVE | Exclude as default; require owner approval, credit/cost review and AI output review |
| Figma-to-code | Figma plugin; templates are editable designs; Figma MCP plus GetLayers MCP rebuild flow | V10 has no implementation-tested Figma adapter | OPTIONAL / UNVERIFIED | Rebuild through project-specific specs; never treat Figma extraction as source of truth |
| MCP coding-agent integration | Official setup for Claude Code, Claude app, Cursor and Codex; generic MCP client setup | V10 AI agent/MCP rules and approval controls | DOCUMENTED / UNVERIFIED | Add only a read/select/build profile after host and credential testing |
| React/Next.js adaptation | Native Next.js source and prompt HTML cross-stack adaptation | V10 detects framework and requires project conventions | PARTIALLY SUPPORTED | Adapt to project framework; retain Next.js source only for Next.js projects |
| Other frontend stacks | Public docs mention React, Vue, Svelte, Astro, Nuxt, HTML, WordPress and Shopify rebuilds | V10 frontend skill is framework-neutral | POSSIBLE / PROVENANCE-DEPENDENT | Use prompt/adaptation path; do not claim parity across frameworks |
| SEO | Server-rendered Next.js, sitemap/robots/canonical/metadata/schema examples and public PageSpeed reports | V10 has no dedicated SEO skill or automatic release gate | PARTIAL / NOT PROJECT-VERIFIED | Generate project metadata and run project-owned SEO checks |
| Performance | Public claims for PageSpeed and scroll lab reports | V10 build/test quality gates exist; no visual performance gate | PARTIAL / SELF-REPORTED | Add independent core-web-vitals, bundle, media and 3D budgets |
| Accessibility | Public docs claim template accessibility/desktop and mobile layouts | V10 UI/UX/frontend require semantic and responsive behavior | NOT ESTABLISHED / REQUIRED | Independent WCAG, keyboard, contrast, reduced-motion and SR testing |

### Free versus paid capabilities

Public evidence separates access as follows:

- Free account: free-content browsing and removal of the website's free-content
  daily limit; free prompts, free backgrounds and 13 AI design tools.
- Unlimited: premium prompt access, with annual/lifetime and fair-use/daily
  allowance conditions described in terms.
- Unlimited Plus: Unlimited content plus premium video backgrounds, premium
  gradients, live tuning and Figma designs.
- Full Stack: Unlimited Plus plus downloadable source code and MCP access.
- Studio credits: separately purchased or Full Stack Lifetime bonus credits
  for image, video and 3D generation; credits expire after three months.

These are provider terms, not V10 entitlements. V10 must check the active
account/plan at each integration call and must not cache, copy or embed
premium source/prompts. Fair-use limits and bulk-copy prohibitions apply.

### MotionSites, Taste and Uiverse comparison

| Provider | Primary role | Overlap | Distinct boundary |
|---|---|---|---|
| MotionSites | Visual discovery and prompt/reference provider | Art direction, landing pages, 3D and media inspiration | No source-first Next.js/package or Figma-to-code workflow established here |
| Taste Skill | Design judgment, visual refinement and copy | Quality review and frontend taste | Does not provide a library or MCP source; improves V10 decisions |
| Uiverse Galaxy | Low-level community HTML/CSS component source | Buttons, cards, controls and patterns | Component adaptation source, not complete page or agent provider |
| GetLayers | Premium page/section/3D/media source and generation workflow | Landing, motion, references and some component/section output | Deeper source, Figma, MCP, Studio and media-generation surface |

GetLayers may complement, not replace, the three existing sources. MotionSites
can inspire. Taste can refine. Uiverse can supply low-level component
candidates. GetLayers can provide a licensed paid/permission-gated project
asset or source where explicitly justified. V10 remains the design orchestrator
and implementation owner.

### MCP and agent compatibility

Official setup documentation provides:

- Claude Code plugin marketplace/install commands;
- Claude app/Desktop custom connector with OAuth-style sign-in;
- Cursor `mcp.json` HTTP server configuration;
- Codex `codex mcp add` using `mcp-remote`;
- custom connector setup for Windsurf, ChatGPT, Cline and generic MCP clients.

Only setup documentation was inspected. It does not establish runtime support
or security behavior for V10.

| Host | Official evidence | V10 posture | Status |
|---|---|---|---|
| GitHub Copilot / VS Code | No dedicated official GetLayers setup claim found | Generic MCP only if host runtime supports the documented server | UNVERIFIED |
| Claude Code | Dedicated plugin install plus MCP sign-in | Potential native plugin/MCP integration; no V10 runtime test | UNVERIFIED |
| Claude app/Desktop | Custom connector setup and account OAuth/sign-in | Generic connector integration; no V10 runtime test | UNVERIFIED |
| OpenAI Codex | Official `codex mcp add` command with `mcp-remote` | CLI/API/MCP orchestration candidate | UNVERIFIED |
| Cursor | Official `mcp.json` HTTP server setup | MCP host candidate; tool/approval behavior must be tested | UNVERIFIED |
| Windsurf | Generic custom connector/setup mention | External MCP candidate | UNVERIFIED |
| Kiro | No dedicated official setup evidence | Generic MCP only if product supports HTTP MCP and auth | UNVERIFIED |
| Cline/ChatGPT/generic MCP | Official generic setup mention | Manual/external MCP integration | UNVERIFIED |

The MCP can search, pull source, rebuild Figma edits, create 3D and gradients,
generate media and spend account credits. It is therefore a write/expense
boundary as well as a source provider. Never expose API keys, MCP tokens,
Studio credit balance or account session data in V10 prompts/logs.

Before activation:

- require account-holder approval and plan/entitlement evidence;
- classify read/search, source-download, file-write, generation and publish tools;
- require separate approval for paid generation and credit spend;
- prohibit source export/repository mirroring from agent tools;
- restrict network and repository writes to the active task scope;
- test OAuth/session expiry, tenant/account separation and cancellation;
- test tool annotation, confirmation and denial behavior in the host;
- record tool calls and returned source IDs with redacted account metadata.

### Commercial licensing and data review

GetLayers terms, inspected on 2027-01-01, state:

- free and paid layer content may be used for personal/client/commercial projects;
- no credit or project-count requirement is stated;
- prompts/source/media may not be scraped, copied or redistributed as a prompt
  library or competing product;
- commercial use is broad but access remains personal, non-transferable and
  subject to plan/fair-use terms;
- premium remixed library scenes/parts may not be resold or standalone-
  redistributed;
- purchased digital content and credits are non-refundable, subject to
  mandatory consumer-law exceptions;
- Studio outputs may belong to the user to the extent legally protected, while
  provider/model terms and library-remix restrictions remain separate;
- AI-generated outputs may be non-exclusive and may resemble other outputs.

Premium prompts and source files are licensed for project use, not for
redistribution into V10. GetLayers is therefore an external provider. V10 may
record a reference and provenance entry but may not create a library copy,
paid prompt catalogue or reusable media pack.

Privacy evidence includes account identity, payment/usage records, Studio
prompts/uploads/results/scenes, provider processing, product analytics and
third-party services including Stripe, Google, OpenAI, OpenRouter, fal,
Cloudflare, Supabase and Vercel. Project data must not be sent to Studio/MCP
generation without a privacy and consent review.

### Missing V10 capabilities

GetLayers integration would expose missing or incomplete V10 capability areas:

1. provider-neutral design-provider registry and entitlement metadata;
2. project brief and art-direction handoff for external provider search;
3. provider reference/selection manifest with source ID, plan, terms and expiry;
4. design-specification generation from provider candidates;
5. Figma-to-source workflow with provenance and independent rebuild verification;
6. visual regression snapshot and browser review workflow;
7. responsive QA matrix and breakpoints for actual project surfaces;
8. accessibility automation and manual evidence;
9. reduced-motion and low-power 3D/WebGL fallback policy;
10. core-web-vitals, bundle, media, 3D and shader budgets;
11. SEO implementation and validation gate;
12. MCP account, credit, tool approval and fair-use control.

### Recommended V10 architecture

GetLayers should be an optional external design provider:

```text
Project Brief
  -> Brand and Art Direction
  -> V10 provider selection gate
  -> optional MotionSites/Taste/Uiverse/GetLayers discovery
  -> GetLayers template/section/3D/background/gradient selection
  -> entitlement and license verification
  -> customize/reference capture
  -> project-native design specification
  -> React/Next/Vue/Svelte/Angular/HTML adaptation
  -> implementation
  -> responsive, accessibility, visual and performance QA
  -> independent review
  -> human/owner acceptance
  -> production workflow
```

V10 owns provider routing, project requirements, design tokens, implementation,
QA and approval. GetLayers supplies external candidate assets/content only.
MotionSites and Uiverse remain optional discovery/adaptation sources, while
Taste Skill is the visual quality/refinement stage. Do not force premium
cinematic visuals into enterprise dashboards or ordinary business applications.

### Exact proposed integration paths

No implementation change is approved by this audit. If separately approved,
future work could add:

- `.devkit/skills/design-provider-selection.md`: provider scoring, project-fit
  and mandatory provider opt-in.
- `.devkit/skills/design-specification.md`: a provider-neutral design spec
  covering art direction, layout, typography, motion, accessibility and assets.
- `.devkit/skills/production-visual-qa.md`: visual, responsive, SEO,
  accessibility and performance procedures.
- `.devkit/templates/provider-design-brief.md`: brief/source/license/acceptance
  fields for an external design provider.
- `.devkit/config/provider-registry.yaml`: provider ID, status, access mode,
  plan/credit boundary and documentation URLs.
- `.devkit/config/permissions.yaml`: explicit deny/approval entries for paid
  generation, source download, external asset upload and publication.
- `.devkit/workflows/design-review.md`: provider-neutral design review and
  handoff only if existing UI/UX workflows cannot cover it.
- `src/adapters/getlayers.ts`: read-only search/provider adapter if licensed and
  runtime-host evidence is approved.
- `tests/adapters/getlayers.test.mjs`: provider status, entitlement checks,
  no-secret logging, source-download denial, fair-use guards and host mapping.
- `tests/fixtures/getlayers/`: synthetic/owned preview metadata only; never
  premium prompts, source, media or account artifacts.
- `docs/integrations/GETLAYERS-INTEGRATION.md`: setup, plan boundaries,
  MCP/Figma compatibility and privacy terms.
- `docs/validation/getlayers-validation.md`: host/runtime, license, visual,
  SEO, accessibility and performance evidence.
- `.github/skills/getlayers-design/SKILL.md`: optional Copilot/VS Code projection
  only after canonical skill and runtime review.

No GetLayers package, plugin, MCP, source download, Studio generation or
subscription action is approved by this audit.

### Testing and validation requirements

Before implementation or runtime integration:

1. Confirm an owner-approved account/plan and written integration scope.
2. Pin documentation, provider terms and plan behavior at a dated review.
3. Test free prompts/tools separately from paid premium access.
4. Verify template/section/3D/gradient/background/source entitlement from live
   account state; do not infer plan status from public pages.
5. Test MCP setup in each claimed host with a dedicated disposable account.
6. Test sign-in, OAuth/session expiry, account isolation and credential logging.
7. Test read/search, source pull, Figma rebuild, media generation and file-write
   tools as separate permissions.
8. Test credit quote/approval/cancel and generated-result failure/refund behavior.
9. Test source-download fair-use/daily limits and bulk-copy denial.
10. Test prompt/upload privacy and upload of only synthetic/authorized fixtures.
11. Test that premium prompts, source files and media are never mirrored or
    redispatched by V10.
12. Test React/Next.js adaptation, SSR/hydration and project-owned components.
13. Test plain HTML/CSS plus any claimed Vue, Svelte, Angular, Astro, Nuxt,
    WordPress or Shopify adaptation in a disposable fixture.
14. Test Figma plugin-to-MCP workflow with a synthetic frame and source provenance.
15. Test desktop/mobile layout, no overflow and project breakpoints.
16. Test keyboard/focus/ARIA/live-region behavior and manual screen-reader state.
17. Test contrast, dark/light themes and `forced-colors` behavior.
18. Test `prefers-reduced-motion`, static fallbacks and WebGL/3D feature detection.
19. Test video/poster loading, autoplay, network/bandwidth and cancellation.
20. Test bundle, 3D, image/video, shader, LCP/CLS/INP or project-selected
    performance metrics against approved budgets.
21. Test metadata, sitemap, robots, canonical, headings and schema in a project.
22. Re-run repository static validation and test suites; record blocked checks.

No upstream performance/SEO claim or MCP setup example establishes pass evidence
without project-specific execution and an independent review.

### GetLayers decision

**Decision: Optional premium design-provider, external and account-gated.**

GetLayers is suitable as a provider for page/section/3D/media candidate discovery,
paid source/Figma/MCP workflows and hosted generation. It must remain external,
plan-aware, credit-bounded and non-authoritative. V10 owns the project brief,
design specification, adaptation, quality gates and implementation. MotionSites,
Taste Skill and Uiverse remain complementary providers; none should be mandatory
or vendor premium library content into V10.

## Candidate 16 - Aceternity UI

### Provenance and inspected public evidence

- Official source: [Aceternity UI](https://ui.aceternity.com/)
- Documentation: [Aceternity documentation](https://ui.aceternity.com/docs)
- MCP: [Aceternity MCP](https://ui.aceternity.com/mcp)
- Installation: [Aceternity installation](https://ui.aceternity.com/installation)
- Licence: [Aceternity licence](https://ui.aceternity.com/licence)
- Inspection date: 2027-01-01
- Public claims: 100+ free components, 200+ premium blocks, 15+ templates,
  6 full landing pages and 22 interactions
- Public stack: React, Next.js, TypeScript, Tailwind CSS and Motion
- Registry interface:
  `https://ui.aceternity.com/registry/{name}.json`
- MCP: shadcn MCP server configured against the Aceternity registry

Aceternity is a component and block source, not a complete framework runtime.
The public registry exposes shadcn-style item manifests containing source files,
dependencies and targets. A sample `navbar-menu` manifest declares the `motion`
dependency and writes `components/ui/navbar-menu.tsx`.

### Existing V10 evidence

V10 provides UI/UX Designer and Frontend Engineer roles, UI/UX implementation
and frontend engineering skills, frontend instructions, project-stack detection,
framework-neutral frontend guidance, automated testing, code review and evidence
management.

No repository evidence was found for an Aceternity provider registry, component
installation manifest, shadcn-specific adapter, or visual QA runtime. Existing
V10 frontend modules are framework-neutral and must remain authoritative over
provider-specific copy-paste code.

### Capability matrix

| Capability | Aceternity evidence | V10 evidence | Assessment | Recommended posture |
|---|---|---|---|---|
| Free components | 100+ public React/Tailwind/Motion components | UI/UX/frontend skills and project components | CANDIDATE / NOT IMPLEMENTED | Curated per-project adaptation only |
| Premium components and blocks | 200+ premium blocks and additional item categories | V10 no paid-component entitlement layer | ACCOUNT-GATED | Require eligibility and API key approval; never vendor source |
| Website blocks | Heroes, pricing, bento, testimonials, navbars and CTAs | Frontend/UI and component-generation gap | COMPLEMENTARY | Adapt semantic structure and project tokens |
| Templates | 15+ Next.js/Tailwind/Motion/TypeScript templates | V10 no template runtime | PAID / PARTIAL | Use only as a separately licensed project starting point |
| Landing pages | 6 full landing pages; public page examples | V10 UI/UX/frontend workflows | COMPLEMENTARY | Rebuild in project conventions; verify copy and assets |
| Micro-interactions | 22 public interactions and Motion examples | V10 no interaction library policy | OPTIONAL / PERFORMANCE-RISK | Use only for useful feedback or accepted delight |
| Motion/animation | Motion package (`motion/react`) and Framer Motion lineage | V10 frontend skill lacks a motion budget | OPTIONAL / HIGH-RISK | Add reduced-motion fallback and minimize dependencies |
| shadcn registry | `@aceternity` registry with registry JSON and shadcn CLI/MCP | No existing shadcn registry evidence | NATURAL CANDIDATE / UNVERIFIED | Merge one registry entry per project; preserve aliases and registries |
| MCP | Uses shadcn MCP for search, source inspection and install | V10 AI agent/MCP skill; no Aceternity runtime | DOCUMENTED / UNVERIFIED | External orchestration with preview and approval gates |
| CLI | `npx shadcn@latest search/add`, plus free and authenticated registry use | V10 installer may own project-file changes separately | POSSIBLE / RISKY | Use dry-run/preview and diff review before edits |
| Tailwind CSS | Public requirements emphasize Tailwind CSS v4; older v3 compatibility guide exists | V10 is framework/Tailwind agnostic | PLATFORM-SPECIFIC | Adapt only to projects already using a compatible Tailwind setup |
| React/Next.js | Core public stack, React 19, Next.js and TypeScript guidance | V10 frontend skills support detected React/Next.js | STRONGEST FIT | Candidate integration target for React/Next.js only |
| React/Vite/TanStack Start | Public installation guidance identifies React frameworks and lists Vite/TanStack | V10 has no framework-specific runtime claim | POSSIBLE / UNVERIFIED | Test actual registry item in each host/project |
| shadcn/ui | Registry items are shadcn-compatible source additions | V10 has no canonical shadcn module | OPTIONAL | Detect existing shadcn setup; do not initialize it implicitly |
| Vue/Angular/Svelte | No direct Aceternity package evidence found | V10 frontend skill is framework-neutral | UNSUPPORTED DIRECTLY | Adapt concepts manually or choose a native library |

### React and framework compatibility

Aceternity is best suited to React 19 and React frameworks, especially Next.js,
Vite and TanStack Start, with Tailwind CSS and TypeScript. Public installation
guidance explicitly recommends Tailwind CSS v4. Existing Tailwind v3 projects
may accept some source, but compatibility is item-specific and requires testing.

For adaptation:

- React/Next.js: preserve App Router/Server Component boundaries and add
  `"use client"` only where hooks or Motion require it;
- React/Vite: test aliases, imports, bundler behavior and CSS setup;
- shadcn/ui: merge aliases, styles and registries; do not overwrite
  `components.json`;
- TypeScript: retain props, event types and React node types; reject generated
  `any` casts;
- Tailwind v3/v4: verify CSS setup, arbitrary values, theme variables and
  content scanning; do not migrate Tailwind solely for one item;
- Motion: use `motion/react`; verify package selection and peer dependencies;
- Vue/Angular/Svelte: no direct runtime compatibility claim; recreate semantics
  and visual principles in native components.

### MCP and CLI findings

Aceternity does not provide a separate standalone component server that was
verified independently. The official workflow uses:

1. a registry entry in `components.json`;
2. the shadcn MCP server for Claude, Cursor, Codex or another MCP client;
3. shadcn CLI search/add commands;
4. a premium API key for authenticated registry items.

Official setup allows 100+ free items without an API key. Premium blocks, pages
and interactions require an All-Access license and authenticated registry
configuration.

The MCP can search, inspect and install source. It is therefore a write
operation and a dependency/security boundary. It must not be granted unchecked
repository-write or package-install authority.

### MCP compatibility

| Target | Official evidence | V10 posture | Status |
|---|---|---|---|
| GitHub Copilot / VS Code | MCP page names GitHub Copilot and installation guide supports `--client vscode` | Project registry plus shadcn MCP candidate; actual VS Code/Copilot runtime untested | UNVERIFIED |
| Claude Code | Dedicated setup command and MCP prompt guide | CLI/MCP orchestration candidate | UNVERIFIED |
| Cursor | Dedicated setup command and MCP prompt guide | CLI/MCP orchestration candidate | UNVERIFIED |
| OpenAI Codex | Official MCP page and installation copy | CLI/MCP orchestration candidate | UNVERIFIED |
| Windsurf, Devin, Cline, Replit, opencode, Kiro, Gemini CLI | Marketplace/client list names them, but no dedicated V10 runtime test | Generic MCP/CLI only | UNVERIFIED |
| Generic MCP client | Public docs permit other shadcn-MCP-compatible clients | Manual MCP configuration; host support must be tested | UNVERIFIED |

No support claim should infer native V10 subagent or MCP behavior from Aceternity
documentation alone. Product interface, MCP version and approval behavior must
be tested separately.

### Free versus premium assessment

Free:

- 100+ components for personal and commercial React projects;
- copy/paste or shadcn CLI/MCP install;
- no API key for free registry items;
- Next.js, React, Tailwind and Motion support is claimed.

Premium:

- 200+ premium blocks;
- 15+ templates;
- 6 full landing pages;
- 22 interactions;
- one-time 1-year or lifetime access, with team/lifetime options;
- API-key-gated authenticated registry for MCP/CLI;
- key must be stored as an environment variable and kept out of git.

Pricing is public evidence only. No subscription or purchase is approved.
A premium license must be verified for the exact project/team count and expiry
before any premium source is installed.

### Licensing and redistribution

Public pricing states free components are available for personal and commercial
projects. The Aceternity licence permits unlimited end products and modification,
but prohibits redistribution of source files or derivative products as stock,
marketplace themes/templates or source redistribution.

License implications:

- finished client websites/SaaS apps may be permissible under the stated terms;
- premium source may not be copied into V10 as a reusable commercial catalogue;
- a V10 template/skill that redistributes Aceternity source or derivative source
  would exceed the proposed provider boundary;
- third-party components may carry separate open-source or CC terms;
- the licence is agreement between the user and item author according to the
  public page, and Aceternity UI is not a party to that agreement.

Before reuse, record:

- exact item name and registry URL;
- exact registry response and source hash;
- author/Aceternity source attribution;
- license status and plan/expiry;
- third-party dependency/assets and their terms;
- project count/team scope;
- whether the result is a finished end product or reusable library source.

### Comparison with existing design providers

| Provider | Primary role | Overlap | Distinct boundary |
|---|---|---|---|
| MotionSites | Visual discovery and cinematic page inspiration | Landing, motion and art direction | External catalog; not primarily a shadcn component runtime |
| Taste Skill | Visual quality and copy refinement | Micro-interaction quality and visual review | Judgment/QA practice; no component registry |
| Uiverse Galaxy | Community HTML/CSS component snippets | Buttons/cards/controls and patterns | Fragment source requiring framework adaptation |
| GetLayers | Premium page/section/3D/media provider | Landing pages, motion and source | Hosted source/MCP/Stdio/media ecosystem |
| Aceternity UI | React/shadcn component, block and landing-page registry | Landing, motion and component sourcing | Strongest direct React/Next.js and shadcn CLI/MCP fit |

Aceternity complements rather than replaces Uiverse or GetLayers. Uiverse is
lower-level community CSS; Aceternity is shadcn/React-oriented; GetLayers is
source/Figma/media-oriented; MotionSites provides inspiration; Taste provides
quality judgment. V10 remains the design-system and implementation authority.

### Security and maintainability requirements

Every registry item is executable source content. It must be treated as an
untrusted package:

- preserve existing `components.json` aliases, styles and registry entries;
- preview/diff before file creation or package installation;
- never place API keys in prompts, source, logs or evidence;
- never overwrite existing component files without approval;
- review all dependencies and package-manager changes;
- scan remote source and third-party assets;
- prohibit lifecycle scripts or unsupported network actions unless approved;
- pin or record the registry item and response digest;
- keep premium source inside the licensed project only;
- add a provenance/attribution record;
- use project components and tokens rather than provider defaults;
- remove decorative animation that adds no state or user benefit.

### Recommended V10 architecture

Aceternity should be an optional React/shadcn component provider:

```text
Project brief and existing design system
  -> provider eligibility check
  -> shadcn registry search
  -> source/dependency/license preview
  -> human/owner approval
  -> selected component/block/page install
  -> project token and framework adaptation
  -> accessible responsive implementation
  -> visual and performance verification
  -> independent review
  -> provenance record
```

The adapter responsibilities should be:

- detect React/Next.js and existing shadcn setup;
- merge a registry entry without overwriting project configuration;
- search and preview item manifests;
- inspect dependencies and source before install;
- detect premium items and stop without a verified license/key;
- use CLI or MCP only after confirmation;
- adapt names, imports and tokens to project conventions;
- preserve keyboard, focus, semantic and reduced-motion behavior;
- record source, license and installed file provenance.

Do not make Aceternity mandatory for every project. Do not initialize shadcn or
Tailwind for a project that already uses another component system.

### Exact proposed integration paths

No implementation change is approved by this audit. If separately approved,
future work could add:

- `.devkit/skills/aceternity-component-adaptation.md`: eligibility, preview,
  source review, adaptation and provenance rules.
- `.devkit/skills/shadcn-registry-management.md`: project-local registry merge,
  conflict detection and package review.
- `.devkit/templates/provider-component-review.md`: item, license, source,
  dependency, accessibility and visual-risk fields.
- `.devkit/config/provider-registry.yaml`: optional provider status and
  `@aceternity` registry metadata without credentials.
- `.devkit/config/permissions.yaml`: add approval rules for registry writes,
  dependency installation and premium API-key use.
- `src/adapters/aceternity.ts`: read-only registry search/source adapter only;
  no remote source install by default.
- `tests/adapters/aceternity.test.mjs`: config merge, conflict, dry-run,
  secret redaction, premium denial and source provenance tests.
- `tests/fixtures/aceternity/`: synthetic `components.json` and registry items;
  no premium source or real API key.
- `docs/integrations/ACETERNITY-INTEGRATION.md`: setup, host support,
  licensing and removal/rollback guidance.
- `docs/validation/aceternity-validation.md`: versioned runtime evidence.
- `.github/skills/aceternity-ui/SKILL.md`: optional Copilot/VS Code projection
  after canonical skill and runtime review.

No `components.json` was found in this repository. Any future project mutation
must merge with existing project configuration and preserve unrelated entries.

### Testing and validation requirements

Before implementation or runtime integration:

1. Test registry merge in a clean React/Next.js fixture.
2. Preserve existing styles, aliases and other registry entries.
3. Test idempotent repeat setup and no overwrite for existing files.
4. Test CLI search/add and MCP search/install in separate disposable projects.
5. Test Claude Code, Cursor, Codex and VS Code/Copilot MCP setup separately.
6. Test free registry items without a premium API key.
7. Test premium items with missing, expired and valid keys in a controlled
   licensed fixture.
8. Test 401/403/license-expiry behavior and no fallback to source guess/copy.
9. Test API-key redaction in prompts, logs, config and evidence.
10. Test package-manager dependency changes and peer-dependency resolution.
11. Test React 19, Next.js App Router, Vite and TanStack Start item compatibility.
12. Test Tailwind v3/v4 fixtures and verify CSS variable/theme differences.
13. Test shadcn initialization only in an approved shadcn project.
14. Test TypeScript prop types and client/server boundaries.
15. Test accessible names, keyboard/focus, escape/dismiss and live regions.
16. Test 375px and 1280px layouts plus project-supported breakpoints.
17. Test dark/light themes and forced-colors behavior.
18. Test `prefers-reduced-motion` and static fallbacks.
19. Test animation cost, bundle impact and runtime re-render behavior.
20. Test source hash/provenance and third-party asset/dependency licenses.
21. Re-run V10 static validation and relevant repository tests.

No visual screenshot or successful CLI exit is pass evidence without source
review, accessibility behavior and project-quality checks.

### Aceternity UI decision

**Decision: Optional React/shadcn component provider.**

Aceternity is a credible source for free React components and premium blocks,
pages and interactions, with a strong React/Next.js/TypeScript/Tailwind/Motion
fit and official shadcn registry/CLI/MCP workflow. It should remain optional,
per-project and provider-pinned. Premium source requires verified eligibility
and a separate API-key approval. V10 owns adaptation, accessibility, visual QA,
performance and provenance.

## Candidate 17 - ThreeUI

### Provenance and inspected release evidence

- Official source: [ThreeUI browse](https://threeui.com/browse)
- Documentation: [ThreeUI installation](https://threeui.com/installation)
- MCP: [ThreeUI MCP](https://threeui.com/mcp)
- Public repository:
  [MengTo/threeui](https://github.com/MengTo/threeui)
- Inspected main commit:
  `68802d5428071ada5c20db8094b1649e6bb770ed`
- Public package: `@designcodeio/threeui`
- Inspected package version: `1.2.0`
- Public package license: MIT
- Repository license: MIT, Copyright (c) 2026 Meng To
- Repository description: Open-source Community catalog and source
- Inspection date: 2027-01-01

The public repository contains an MIT Community package, application source,
assets, font and third-party notices, package metadata and tests. It explicitly
filters Pro and Beta implementations from the public synchronization boundary.
The npm package is a React package, not a framework-neutral WebGL runtime.

### Existing V10 evidence

V10 provides UI/UX Designer and Frontend Engineer roles, UI/UX implementation
and frontend engineering skills, project-stack detection, framework-neutral
frontend instructions, automated testing, code review and evidence management.

The repository search found no existing ThreeUI provider manifest, WebGL budget,
3D component registry, GPU fallback policy or visual-performance harness.
Existing V10 motion guidance is incomplete; GetLayers and existing audit text
already identify the missing WebGL, reduced-motion and performance gate areas.
ThreeUI should close only a 3D/WebGL provider role, not duplicate the V10
frontend engine or design system.

### Community versus Pro

| Area | Community evidence | Pro evidence | V10 posture |
|---|---|---|---|
| Components | Public MIT package and repository source | Pro implementation source excluded from public package | Community is reviewable; Pro remains entitlement-gated |
| Catalog | 50 parent components, 111 Community routes, 141 variants plus 23 singleton components in public README | More templates/components/prompts/source accessible by Pro | Do not bulk mirror either catalog |
| Three.js scenes | Community live scenes and source variants | Additional authenticated/Pro source variants may exist | Use only if project requirements justify WebGL |
| WebGL backgrounds | Public package and browser implementations | Pro variants may add more options | Require static fallback and performance budgets |
| Shaders/GLSL | Public shader modules/components exist | Pro shaders/source may be entitlement-gated | Review shader dependencies and GPU cost |
| 3D assets | Included MIT ThreeUI assets plus third-party fonts/runtime notices | Pro assets/component source not in public repository | Per-file provenance and third-party terms required |
| Hero/landing sections | Community sections and package components | Pro landing pages/templates | Adapt to project semantics and copy |
| npm package | `@designcodeio/threeui` 1.2.0 public package | Pro source is not published to npm | Community package may be considered only after package review |
| CLI | Public package repository includes CLI package package, but Pro CLI source access is private-entitled | OAuth PKCE CLI downloads entitled source; refuses changed-file overwrite unless `--force` | Runtime use requires entitlement and explicit human approval |
| MCP | Public MCP page describes authenticated Pro access | Requires verified membership and premium source access | Optional, account-gated external tool only |

The public README explicitly states that Pro/Beta source is deliberately not
published to npm and that the public repository sync fails closed. A package
install must not be inferred to grant Pro source or entitlement.

### Capability matrix

| Capability | ThreeUI evidence | V10 evidence | Assessment | Recommended posture |
|---|---|---|---|---|
| 3D/WebGL components | Three.js, React package, scenes and shader components | V10 frontend skill only | COMPLEMENTARY / HIGH-COST | Optional provider for accepted 3D requirements |
| Community components | 50 parent components and public source/package | V10 UI/UX/frontend modules | REVIEWABLE | Curated package/subpath import; no bulk install |
| Pro components | Public catalog description and private-entitled source | No entitlement registry | ACCOUNT-GATED | License/ownership check and explicit approval |
| Three.js scenes | Live community components and asset-backed scenes | No canonical scene lifecycle policy | OPTIONAL | Lazy-load, isolate and cleanup WebGL resources |
| WebGL backgrounds | Public component catalog and browser shaders | No canonical fallback gate | HIGH-RISK | Static CSS/image fallback and GPU capability detection |
| GLSL shaders | Public shader implementation modules | V10 no shader review gate | OPTIONAL / PERFORMANCE-RISK | Review compile paths, precision, frame cost and fallbacks |
| 3D assets | Asset licenses and remote/local asset handling | V10 no asset provenance manifest | REVIEW REQUIRED | Record source, format, size, license and loader |
| Hero sections/landings | Browse catalogue and responsive routes | V10 UI/UX/frontend workflows | COMPLEMENTARY | Preserve semantics, copy and accessibility |
| Motion effects | Interactive components and React package | V10 reduced-motion guidance incomplete | OPTIONAL | Prefer CSS/static fallback and pause offscreen |
| npm package | MIT package, React peer range, Three.js dependencies and subpath exports | V10 package review/process exists | VALID CANDIDATE / NOT INSTALLED | Pin package, lock transitive versions and scan supply chain |
| Vanilla JavaScript | Public app/HTML scenes and source model exist | V10 supports plain HTML patterns but no ThreeUI adapter | SOURCE-PERMISSIVE / UNVERIFIED | Reuse only public source if licence/asset review passes |
| React/Next.js | React package, peer ranges React >=18 <20, React DOM >=18 <20 | V10 detects framework and has React/Next conditional use | STRONGEST FIT | Test SSR/hydration, client boundaries and dynamic imports |
| Vite | Public repository is Vite-based and package has Vite build tooling | V10 project detection supports framework evidence | POSSIBLE | Test in a Vite fixture; do not assume Next.js behavior |
| TypeScript | Package exports types and source includes `.tsx` | V10 frontend guidance supports typed implementation | STRONG FIT | Verify declarations and framework types |
| Other frameworks | No direct Vue/Svelte/Angular adapter evidence found | V10 frontend skill is framework-neutral | UNSUPPORTED DIRECTLY | Adapt concepts/source only after review; no runtime claim |
| Mobile GPU | No project/device evidence established | V10 no WebGL/mobile gate | NOT ESTABLISHED | Cap DPR, geometry, particles and frames; test low/mid/high tiers |
| Accessibility | Components do not establish complete WCAG behavior | V10 UI/UX/frontend require semantic and accessible behavior | NOT ESTABLISHED | Independent keyboard, contrast, fallback and screen-reader tests |

### Npm package and source compatibility

Inspected package metadata declares:

- package name `@designcodeio/threeui`;
- version `1.2.0`;
- MIT license;
- React peer range `>=18 <20`;
- React DOM peer range `>=18 <20`;
- Three.js peer range `>=0.149 <1`;
- dependencies for `three128` and `three165`;
- subpath exports for components and assets;
- CSS export at `@designcodeio/threeui/style.css`;
- package assets and README/license/asset notices.

The public import example is React-compatible:

```tsx
import "@designcodeio/threeui/style.css";
import { EmeraldHorizonBackground } from "@designcodeio/threeui";
```

This is evidence of a React package, not evidence of framework-wide compatibility.
Next.js server components must avoid browser-only WebGL APIs unless the component
is client-marked/dynamically loaded. Vite and React SPA clients may be more
directly compatible, but actual package peer resolution and bundle behavior
remain runtime-validation targets.

Vanilla JS and HTML scenes may be reconstructed only from public source and asset
reviews. Vue, Svelte and Angular have no direct official package adapter evidence
and should receive a native adaptation or an explicit unsupported result.

### MCP and agent compatibility

The public MCP page identifies authenticated Pro access:

- MCP is for Pro members;
- it can expose templates, components, prompts and source files;
- source access requires verified membership;
- credentials and source entitlement must not be embedded in V10.

No runtime MCP schema, tool annotations or host setup was verified during this
audit. The public repository also exposes a private-entitled CLI, OAuth with
PKCE and owner-only refreshable sessions.

| Host | Public evidence | V10 posture | Status |
|---|---|---|---|
| VS Code + GitHub Copilot | No dedicated ThreeUI setup claim found | Generic MCP/CLI only after host support test | UNVERIFIED |
| Claude Code | No dedicated setup page found in inspected public pages | MCP/CLI can be considered only externally | UNVERIFIED |
| OpenAI Codex | No dedicated setup page found | External MCP/CLI only | UNVERIFIED |
| Cursor | No dedicated setup page found | External MCP/CLI only | UNVERIFIED |
| Windsurf/Kiro/Cline/OpenCode | No dedicated setup evidence | No support claim | UNVERIFIED |
| Generic MCP client | Public MCP endpoint and account entitlement likely required | Host-neutral MCP only after schema/auth test | UNVERIFIED |

Before MCP/CLI use:

- require explicit Pro entitlement verification;
- keep OAuth refresh/session data outside repository prompts and logs;
- use read-only search/preview before source download;
- classify source download, file write, package install and network generation
  as separately approved actions;
- deny overwriting changed project files unless a specific human approval exists;
- never include the `--force` behavior in unattended/default runs;
- record source item and server response hashes.

### Performance and accessibility requirements

ThreeUI must meet project gates before production use:

- detect WebGL1/WebGL2 support and fail to a static CSS/image fallback;
- respect `prefers-reduced-motion`;
- suspend or stop animation when offscreen or hidden;
- provide a keyboard-operable and semantic HTML fallback;
- keep headline, navigation and content visible outside the canvas;
- cap device pixel ratio and rendering resolution on mobile;
- limit geometry, texture, shader and particle budgets by project tier;
- lazy-load the scene/package after stable content or a user intent;
- avoid forced layout/resize loops and monitor long tasks;
- dispose renderers, geometries, materials, textures, listeners and animation
  frames on unmount;
- provide timeout, context-loss and WebGL initialization fallbacks;
- preserve contrast and readable text over shaders/animations;
- avoid essential information conveyed only through motion or GPU rendering;
- test low-power, reduced-motion, no-WebGL and network-constrained modes.

No public ThreeUI preview or claimed rendering effect is pass evidence without
project-specific FPS, memory and visual verification.

### License and supply-chain review

Community:

- application code, Community component code and ThreeUI-authored Community
  imagery are MIT;
- the repository root copyright is Copyright (c) 2026 Meng To;
- bundled fonts use SIL Open Font License 1.1;
- bundled Three.js runtime files are MIT;
- remote catalog media and thumbnails are external and not MIT-covered;
- Community HTML scenes may reference public CDNs or ThreeUI public media
  endpoints.

Pro:

- Pro implementation source is not MIT-published in the public Community repo;
- public sources do not establish a reusable Pro redistribution license;
- Pro source, assets and downloads require active entitlement and provider terms;
- Pro source must not be redistributed or mirrored into V10;
- a commercial project must verify entitlement scope before installation.

Before reuse, record:

- package or source commit/tag and package hash;
- item name and Community/Pro classification;
- root MIT notice and repository-specific notices;
- asset/font/license files;
- remote URLs/CDN dependencies and third-party package provenance;
- exact installed project scope and team entitlement.

### Comparison with existing providers

| Provider | Primary role | ThreeUI distinction | Recommended overlap |
|---|---|---|---|
| Aceternity UI | React/shadcn component, block and landing-page provider | Aceternity is primarily UI/React, while ThreeUI is 3D/WebGL-first | Use Aceternity for standard UI; ThreeUI only for measured visual/interaction value |
| GetLayers | Premium page/section/3D/media/source provider | GetLayers is broader and source/Figma/MCP/media-oriented | Prefer GetLayers for complete pages; ThreeUI for isolated scenes/effects |
| MotionSites | Visual inspiration and prompt/provider | MotionSites is discovery/art direction; ThreeUI is implementation package/source | Use MotionSites for inspiration, ThreeUI for a vetted React scene |
| Taste Skill | Visual refinement and QA | Taste defines quality review; ThreeUI supplies visual implementation | Taste remains independent reviewer |
| Uiverse Galaxy | Community HTML/CSS component source | Uiverse is generic UI snippets; ThreeUI is GPU/WebGL-specialized | Use Uiverse for normal controls; ThreeUI only for 3D effects |

ThreeUI should not replace any provider or V10 design system. It is the most
specialized and highest-risk source in this group.

### Recommended V10 architecture

ThreeUI should be an optional 3D/WebGL provider:

```text
Project brief
  -> art direction and task/interaction need
  -> provider eligibility gate
  -> ThreeUI Community/Pro candidate search
  -> license, asset, package and GPU review
  -> static alternative and 3D acceptance decision
  -> lazy-loaded project-native React adaptation
  -> static/CSS fallback
  -> responsive, accessibility and performance QA
  -> independent review
  -> human/owner acceptance
```

Do not force 3D into ordinary dashboards, forms or enterprise applications.
Prefer a static visual, CSS effect or existing UI component unless motion,
depth or 3D interaction provides a measurable product value.

### Exact proposed integration paths

No implementation change is approved by this audit. If separately approved,
future work could add:

- `.devkit/skills/threeui-webgl-adaptation.md`: Community/Pro eligibility,
  React adaptation, GPU fallback and asset/source provenance.
- `.devkit/skills/webgl-performance-accessibility.md`: lazy loading, DPR,
  frame, memory, context-loss, reduced-motion and static-fallback requirements.
- `.devkit/templates/3d-provider-review.md`: item classification, package,
  license, GPU, asset and acceptance fields.
- `.devkit/config/provider-registry.yaml`: provider status and Community/Pro
  access metadata without credentials.
- `.devkit/config/permissions.yaml`: package-install, source-download,
  OAuth/CLI/MCP and GPU/network approval rules.
- `src/adapters/threeui.ts`: read-only public-catalog/package metadata adapter
  only after implementation approval.
- `tests/adapters/threeui.test.mjs`: package provenance, license, subpath imports,
  Pro entitlement denial and secret redaction.
- `tests/fixtures/threeui/`: synthetic/owned WebGL fixtures and static fallbacks;
  no Pro source or paid assets.
- `docs/integrations/THREEUI-INTEGRATION.md`: setup, React/Next/Vite support,
  Community/Pro boundaries and performance policy.
- `docs/validation/threeui-validation.md`: versioned runtime, GPU and memory evidence.
- `.github/skills/threeui/SKILL.md`: optional thin Copilot/VS Code projection
  only after canonical skill and runtime review.

No package install, MCP/CLI login, source download or Pro entitlement action is
approved by this audit.

### Testing and validation plan

Before implementation or package integration:

1. Pin and verify package version `1.2.0` or a later approved release.
2. Verify npm provenance, lockfile integrity and package contents.
3. Review MIT and asset/font/third-party notices.
4. Test React peer dependency resolution and no package conflict.
5. Test Next.js App Router client boundaries, SSR and hydration.
6. Test Vite client rendering and browser module behavior.
7. Test TypeScript declarations and subpath exports.
8. Test npm package CSS and asset `public/` requirements.
9. Test community versus Pro entitlement denial.
10. Test MCP/CLI login, OAuth PKCE, session storage and logout in a disposable
    approved account if an owner later approves.
11. Test source overwrite, changed-file protection and `--force` denial.
12. Test WebGL1/WebGL2 detection and no-WebGL fallback.
13. Test context loss/restoration and renderer cleanup.
14. Test low/mid/high mobile GPU tiers and desktop GPUs.
15. Test cap on DPR, geometry, texture, shader, particle and render resolution.
16. Test 375px and 1280px layouts plus project-supported breakpoints.
17. Test offscreen pause, visibility pause and unmount disposal.
18. Test `prefers-reduced-motion`, static poster/CSS fallback and no essential
    motion information.
19. Test keyboard, focus, semantic text, contrast and screen-reader behavior.
20. Measure bundle size, LCP/CLS/INP or project-selected web vitals, FPS,
    frame-time variance, long tasks and memory growth.
21. Test network offline/slow asset loading and timeout behavior.
22. Re-run V10 static validation and relevant repository tests.

No package import, preview screenshot or local page load establishes pass
without performance, accessibility, cleanup and security evidence.

### ThreeUI decision

**Decision: Optional 3D and WebGL design provider.**

ThreeUI has a credible MIT Community React/package boundary and distinctive
Three.js/WebGL/GLSL component coverage. It is not a universal frontend
library and is unsuitable as a default package for ordinary applications.
Community source may be evaluated through a pinned package review; Pro content
requires verified membership, separate approval and no redistribution. V10
should own the fallback, performance, accessibility, adaptation and QA gates.

## Candidate 18 - gluestack

### Provenance and inspected public evidence

- Official website: [gluestack.io](https://gluestack.io/)
- gluestack-ui documentation:
  [Introduction](https://gluestack.io/ui/docs/home/overview/introduction)
- GitHub organization: [gluestack](https://github.com/gluestack)
- Primary public repository:
  [gluestack/gluestack-ui](https://github.com/gluestack/gluestack-ui)
- MCP: [gluestack MCP](https://gluestack.io/mcp)
- Studio: [gluestack Studio](https://gluestack.io/studio)
- Pricing: [gluestack pricing](https://gluestack.io/pricing)
- Inspection date: 2027-01-01
- Public catalog claim: 335+ screens
- Public components claim: 30+ components and patterns
- Public stable-direction signal: gluestack-ui v5
- Public styling engines: NativeWind v5 and UniWind

gluestack has two materially different surfaces:

1. `gluestack-ui`: a copy-paste React/React Native component library that can
   run in Expo and React Native projects.
2. gluestack Screens/Patterns/Studio/MCP: mobile design prompt/catalog and
   export/prototyping products that may adapt to React Native, native UI,
   Flutter or web frameworks.

They share branding and some platform workflows but must not be merged into one
claim of universal framework compatibility.

### Existing V10 evidence

V10 provides:

- a Mobile Engineer role and [mobile engineering skill](../../.devkit/skills/mobile-engineering.md);
- a UI/UX Designer role and UI/UX/frontend skills;
- project-stack detection and framework-neutral mobile instructions;
- AI agent/MCP design guidance and approval controls;
- canonical permission, secret, evidence and quality-gate rules;
- a cross-platform installer and Copilot-first adapter.

No repository evidence was found for a gluestack provider manifest, Expo project
profile, React Native CLI adapter, RN/Expo test harness or MCP runtime. V10
therefore has mobile capability guidance but no established gluestack runtime
integration.

### gluestack capability matrix

| Area | Public evidence | V10 evidence | Assessment | Recommended posture |
|---|---|---|---|---|
| Mobile screens | 335+ catalog entries across auth, onboarding, chat, commerce, dashboard, social, finance and settings | V10 UI/UX/mobile skills | COMPLEMENTARY | Optional pattern discovery and project adaptation |
| Authentication/onboarding | Sign-in, welcome carousel and profile/setup categories | Mobile/frontend/UI state patterns | CANDIDATE | Preserve auth architecture, validation and consent |
| E-commerce | Product/detail/cart/restaurant/commerce patterns | V10 frontend/mobile flows | CANDIDATE | Adapt data, navigation and payment boundaries |
| Finance/wallet | Wallet, crypto, stock and finance patterns | V10 mobile/security guidance | CANDIDATE / SENSITIVE | Require security review and synthetic data |
| AI chat | Chat/video/AI-category patterns | V10 AI agent/MCP skills | CANDIDATE | Integrate only with approved model/provider and privacy design |
| Dashboards | Fitness, productivity and data-dashboard patterns | V10 mobile/UI workflows | CANDIDATE | Prefer task and data semantics over visual density |
| Social/feed/profile | Social feed, story, profile and settings screens | V10 mobile/UI workflows | CANDIDATE | Apply moderation, privacy and content-state rules |
| Light/dark themes | Screen previews and prompt variants include both modes | V10 frontend/mobile theme guidance | IMPLEMENTED UPSTREAM / PROJECT-SPECIFIC | Map to project tokens and system theme behavior |
| Motion/interactions | Public patterns include layout and motion | V10 lacks a canonical motion QA gate | COMPLEMENTARY / TEST REQUIRED | Preserve reduced-motion and low-power alternatives |
| gluestack-ui components | 30+ copy-paste components; atomic/composable API; Tailwind/NativeWind | V10 frontend/mobile skills | DIRECT NATIVE CANDIDATE | Optional copy-paste source for Expo/RN projects |
| Theming | NativeWind/UniWind/Tailwind CSS v4 and CSS theme tokens | V10 project design-system principles | COMPLEMENTARY | Merge into existing project tokens; do not replace them |
| Accessibility | Documentation claims accessibility by default and platform support | V10 UI/UX/mobile validation requirements | NOT RUNTIME-PROVEN | Test labels, roles, focus, touch targets and screen readers |
| Expo | gluestack-ui v5, Expo Router first | V10 mobile skill, no Expo runtime evidence | STRONGEST FIT | Verify exact SDK/RN/Expo versions before adoption |
| React Native CLI | NativeWind v5 installation and CLI support | V10 mobile skill, no RN CLI runtime evidence | POSSIBLE | Test v5 dependencies and Metro/Babel configuration |
| React Native Web | Public patterns claim React Native Web adaptation; gluestack docs show web-oriented components | V10 frontend/mobile skills | CONDITIONAL | Native component library support must be tested per item |
| Next.js | gluestack-ui v5 explicitly does not support Next.js; refer to v4 | V10 detects frontend stacks | UNSUPPORTED BY V5 | Do not claim v5 native compatibility; use v4 or adapted patterns only |
| SwiftUI | Public pattern prompts claim adaptation through agents | V10 no SwiftUI runtime evidence | PATTERN ADAPTATION ONLY | Recreate native semantics; no gluestack source/runtime |
| Flutter | Public pattern prompts claim adaptation through agents | V10 no Flutter runtime evidence | PATTERN ADAPTATION ONLY | Recreate in existing project conventions |
| Jetpack Compose | Public pattern prompts claim adaptation through agents | V10 no Compose runtime evidence | PATTERN ADAPTATION ONLY | Recreate native semantics; no gluestack runtime |
| Kotlin Multiplatform | Public website advertises adaptation | V10 no KMP runtime evidence | UNVERIFIED PATTERN ADAPTATION | Separate project-level validation |

### gluestack-ui v5 compatibility

Official installation evidence lists:

- Expo `>=50`;
- React Native `>=0.72.5`;
- Node `>16`;
- NativeWind v5 preview or UniWind v1.3 for styling;
- NativeWind v5 with Tailwind CSS v4.2.0, NativeWind v5.0.0-preview.4,
  react-native-css v3.0.4 and `@gluestack-ui` v5 packages;
- UniWind is Expo-only and does not support bare React Native CLI or Next.js;
- v5 Next.js support is explicitly unavailable; v4 is referenced for Next.js.

These are minimums/support statements, not a guarantee that every supported
component or Expo SDK combination works together. Future package resolution and
peer ranges must be checked in the target project.

### gluestack Screens and Studio

gluestack Screens are whole React Native screen prompts, with light/dark
variants and one framework-specific implementation prompt. Public information
states 28 free patterns and 311 Pro patterns. The prompt is described as carrying
the source, dependencies and project-restyling notes.

Studio is a beta app-prototyping workflow. It builds a screen board with
branding, app icon, splash, journeys and tap-through links. Free Studio keeps
three prototypes; paid Studio keeps 50 and adds share links, PDF/PNG,
Figma export and one whole-app prompt. Studio does not demonstrate native
build, store packaging or full-stack app correctness.

Studio may be useful for early design alignment, but it must not become the
source of truth for navigation, auth, API calls or state architecture.

### MCP and agent compatibility

Official MCP setup exposes an HTTP server:

`https://gluestack.io/api/mcp`

It requires a bearer key and provides:

- `search_patterns`;
- `list_patterns`;
- `list_categories`;
- `get_pattern`.

`get_pattern` returns a framework-specific prompt/code, optionally restyled with
accent, secondary colour and app name. The MCP server only reads the catalog;
the coding agent performs project file/package changes.

| Host | Official evidence | V10 posture | Status |
|---|---|---|---|
| Claude Code | Official terminal setup example | MCP orchestration candidate | UNVERIFIED |
| Cursor | Public website and MCP setup claim | MCP orchestration candidate | UNVERIFIED |
| VS Code/GitHub Copilot | Homepage names VS Code/Copilot support | Generic MCP/extension support may depend on host; no V10 runtime test | UNVERIFIED |
| OpenAI Codex | Homepage and MCP setup name it | MCP orchestration candidate | UNVERIFIED |
| Windsurf | Homepage names it | Generic MCP orchestration only | UNVERIFIED |
| Gemini CLI | Homepage names it | Generic MCP orchestration only | UNVERIFIED |
| Lovable/RapidNative | Public example/app-builder support | Prompt or external orchestration; not native V10 support | UNVERIFIED |
| SwiftUI/Flutter/Jetpack/KMP | Homepage claims AI adaptation, not native MCP components | Pattern adaptation only | UNVERIFIED |

MCP limits in public pricing:

- Hobby: 50 requests/day, 2 keys;
- Pro/Studio: 1,000 requests/day, 10 keys;
- every search/list/fetch counts across keys;
- Hobby cannot fetch Pro pattern code;
- MCP keys act as the account and must be revocable.

No API key, MCP setup or Studio account is approved. A future adapter must keep
credentials in approved secret storage and never place them in source, prompts,
logs or trajectories.

### Free versus paid features

Free/Hobby:

- MIT gluestack-ui components;
- 28 free screens/patterns;
- browse/preview all catalog entries;
- MCP for free patterns;
- 50 MCP requests/day;
- 2 MCP keys;
- Studio with 3 prototypes and gluestack badge.

Pro:

- 311 Pro screens;
- unlimited Pro prompts/source;
- 1,000 MCP requests/day;
- 10 MCP keys;
- team seats;
- new monthly Pro screens.

Studio:

- Pro access plus 50 prototypes;
- view-only share links;
- PDF/PNG/Figma export;
- app icon/splash download;
- whole-prototype prompt.

Commercial use of copied patterns is publicly described as permitted, but
patterns themselves may not be resold as a kit. Exact copyright/terms and
package notices must be rechecked before implementation.

### License assessment

Public gluestack-ui repository and documentation identify gluestack-ui under
MIT. The README copyright line is Copyright (c) 2026 GeekyAnts.

V10 should preserve:

- gluestack-ui MIT notice and repository/package license files;
- package-specific third-party licences and peer dependencies;
- source attribution for adapted public patterns;
- paid pattern/prototype entitlement scope;
- no redistribution of paid screens as a kit/library;
- no copy of API keys, MCP keys or account data.

The MCP/Studio/paid screen terms are commercial/service terms, not MIT rights
merely because a public catalogue page is visible. Entitlement must be checked
at runtime and before source/file export.

### Recommended V10 architecture

Gluestack should be an optional mobile design provider:

```text
Project brief and mobile framework
  -> existing navigation/component/auth architecture
  -> V10 provider selection gate
  -> gluestack screen/pattern discovery
  -> free/Pro entitlement check
  -> framework adaptation plan
  -> project branding/design-token mapping
  -> navigation/state/API integration
  -> accessible responsive implementation
  -> mobile test and visual QA
  -> independent review
  -> owner acceptance
```

Responsibilities:

- gluestack-ui for native component implementation in eligible Expo/RN projects;
- gluestack Screens for pattern discovery and agent prompt adaptation;
- gluestack Studio for prototype flow review, not architecture;
- MCP only for catalog search/fetch under approved secret/limit controls;
- V10 owns framework detection, design-system integration and test evidence.

Do not force gluestack for every React Native project. Do not replace existing
navigation, auth or design systems solely to match a catalog pattern.

### Exact proposed integration paths

No implementation change is approved by this audit. If separately approved,
future work could add:

- `.devkit/skills/mobile-screen-adaptation.md`: provider selection, React Native
  framework detection, screen restyling and architecture preservation.
- `.devkit/skills/gluestack-ui-adaptation.md`: v5 CLI/component copy-paste,
  NativeWind/UniWind, Expo/RN CLI, theming and migration boundaries.
- `.devkit/templates/mobile-screen-review.md`: source, entitlement, navigation,
  state, auth/API, accessibility and test fields.
- `.devkit/config/provider-registry.yaml`: provider ID/status/access metadata
  for gluestack components/screens/MCP/Studio.
- `.devkit/config/permissions.yaml`: package installation, MCP key access,
  paid pattern fetch and file-write approval rules.
- `src/adapters/gluestack.ts`: read-only search/pattern metadata adapter only
  after runtime and license approval.
- `tests/adapters/gluestack.test.mjs`: provider status, entitlement, key
  redaction, framework routing and no-overwrite behavior.
- `tests/fixtures/gluestack/`: synthetic Expo/RN fixtures and screen metadata;
  no paid source or account artifacts.
- `docs/integrations/GLUESTACK-INTEGRATION.md`: setup, plan boundaries,
  framework matrix and MCP/Studio compatibility.
- `docs/validation/gluestack-validation.md`: versioned Expo/RN and MCP evidence.
- `.github/skills/gluestack-mobile/SKILL.md`: optional Copilot/VS Code projection
  only after canonical skill and runtime review.

No package install, MCP key, Studio purchase or paid pattern download is
approved by this audit.

### Testing and validation requirements

Before implementation or runtime integration:

1. Pin Expo SDK, React Native, Node, gluestack-ui and styling-engine versions.
2. Test Expo with Expo Router and a supported Expo SDK.
3. Test React Native CLI with NativeWind v5.
4. Test UniWind only in Expo and report RN CLI/Next.js unsupported status.
5. Test React Native Web against any selected gluestack component.
6. Test Next.js v5 rejection and use v4 only in an explicitly supported fixture.
7. Test SwiftUI/Flutter/Compose/KMP adaptation as prompt-to-source workflows,
   not native gluestack runtime claims.
8. Test MCP key creation, Bearer auth, expiration, revoke and secret redaction.
9. Test free and Hobby limits, Pro/Studio entitlement and 401/403 behavior.
10. Test MCP search/list/fetch request counts and reset behavior.
11. Test get_pattern framework, accent, app name and styling-engine routing.
12. Test no-overwrite/diff behavior for existing screens and dependencies.
13. Test package/CLI peer dependencies, Metro/Babel/PostCSS and lightningcss
    pinning where applicable.
14. Test light/dark/system theme and project-token mapping.
15. Test touch targets, labels, roles, focus/keyboard/accessibility and screen
    reader order on iOS/Android.
16. Test navigation, deep links, auth state, loading/error/empty and offline states.
17. Test motion and reduced-motion behavior and low-end device performance.
18. Test responsive phone/tablet/portrait/landscape and safe-area behavior.
19. Test Expo Go and native build profiles without sign-through store release.
20. Test Studio export/PDF/PNG/Figma/prompt only in a licensed/dedicated fixture.
21. Re-run V10 static validation and relevant repository tests.

No homepage, prompt, preview or Studio board is pass evidence without project
build, mobile UI and independent QA evidence.

### gluestack decision

**Decision: Optional Mobile Design and Screen Provider.**

gluestack is strongest as an Expo/React Native pattern and component provider.
gluestack-ui v5 is MIT and native/mobile-focused; NativeWind v5 supports Expo
and React Native CLI, while UniWind is Expo-only and v5 Next.js support is
explicitly unavailable. Screen/Studio/MCP output may be adapted to other
frameworks, but those adaptations are not native gluestack runtime integrations.
V10 should own framework detection, existing architecture preservation,
accessibility, mobile QA and entitlement controls.

## Cross-candidate comparison

| Candidate | Primary value | License posture | V10 overlap | Recommended posture |
|---|---|---|---|---|
| Antigravity/AAS | Large discovery catalog and role bundles | MIT code; CC BY 4.0 docs; third-party mixed | AI, MCP, testing, DevOps, security | Curated manifest/reference; no bulk install |
| VoltAgent | Curated official skills | Mixed; per-source review needed | AI, MCP, testing, security | Reuse selected entries only |
| Vercel Vibe Platform | Application-generation architecture | MIT repository | AI orchestration, testing, sandbox, preview | Module specification; provider-neutral adaptation |
| Taste | Distinctive frontend and copywriting | MIT | UI/UX and frontend | Reference/adapt small guidance; no hook/scripts |
| MUKE VibeKit | Next.js product scaffolding framework | License not detected | Project planning/frontend/deployment | Exclude until license and stack-neutral adaptation exist |
| Easy-Vibe | AI product education | CC BY-NC-SA 4.0 | Learning/non-core | Reference only; exclude direct reuse |
| Project Aegis | Requirements, architecture, security, QA, operations and approval | Apache-2.0; `NOTICE`/trademark obligations | Architecture, governance, testing, AI safety, deployment | Curated procedure adaptation; no bulk import or duplicate module |
| VibeRaven | Local replay, PostgreSQL/Supabase checks, race testing, launch review and MCP | MIT root/wrapper; Apache-2.0 sessions package; third-party dependency review needed | Release readiness, RLS, QA, architecture context, security, deployment | Optional specialized provider engine; thin skill/MCP adapters only |
| ECC | Harness agents, skills, hooks, memory, continuous learning, MCP and AgentShield | MIT root/universal/AgentShield; third-party dependencies and hosted ECC Tools are separate | Orchestration, skills, hooks, memory, security, adapters | Curated adapters and memory/hook ideas; no bulk install or automatic runtime |
| GodMode | Five-phase engineering loop, routing, TDD, two-stage/cross-model review, grounding and completion evidence | MIT; no runtime dependencies; copied third-party patterns need attribution/license checks | Workflow orchestration, planning, execution, review, release | Primary V9 workflow inspiration; selective V10 integration only |
| GitHub Spec Kit | Constitution, specification, planning, tasks, converge, bugfix, idea assessment, extensions and workflows | MIT; Python 3.11+ and MCP/dependency review; community components are not endorsed | Specification, planning, tasks, process automation | V7 structured-process engine; selective canonical workflow/adaptation only |
| mini-SWE-agent v2 | Minimal bash coding agent, issue/bug fixing, LiteLLM providers, local/Docker/Podman-style environments, trajectories and SWE-bench | MIT; Python 3.10+, LiteLLM/OpenAI/transitive dependencies and optional sandbox/provider dependencies | Optional issue repair, local debugging, benchmark and trajectory evidence | Optional source-pinned engine under V10/Aegis/GodMode/Spec; no mandatory runtime or direct deployment authority |
| MotionSites | Visual reference library, 3D/scroll/landing/dashboard examples, free Claude skills and commercial MCP/Studio | Mixed repository licence; MIT portions plus copyright-owned prompts/media; paid service terms | External design discovery and technique inspiration | Optional read-only provider; V10 owns design, implementation and QA; no paid content or Studio runtime |
| Uiverse Galaxy | Community HTML/CSS UI component archive | MIT; 3,000+ community snippets, creator/Uiverse attribution and embedded third-party assets require per-file review | Component discovery and framework adaptation | Optional curated source; no bulk import or framework runtime |
| GetLayers | Premium templates, sections, 3D scenes, gradients, video, Figma, MCP, Studio and source workflows | Commercial terms; commercial project use, no prompt/library redistribution, paid fair-use/credit/source conditions | Premium design discovery, source and generation | Optional external account-gated provider; V10 owns specification, adaptation and QA |
| Aceternity UI | React/shadcn components, blocks, pages, templates and MCP/CLI installation | Public free/commercial use plus Aceternity licence; premium source redistribution/marketplace themes prohibited | React/Next.js component and block sourcing | Optional per-project shadcn registry; no direct framework/runtime claim or premium source redistribution |
| ThreeUI | MIT Community React/Three.js package plus authenticated Pro MCP/CLI source | Community MIT and asset/font/third-party notices; Pro source entitlement required and not redistributed | 3D/WebGL scene and shader sourcing | Optional 3D-only provider; no default package, GPU assumption or Pro source copy |
| gluestack | React Native/Expo components, mobile screen patterns, MCP and Studio | MIT gluestack-ui; paid screen/MCP/Studio terms, no reselling patterns | Mobile UI, screen discovery and cross-framework prompt adaptation | Optional mobile provider; native compatibility only for Expo/RN and project-validated adaptations elsewhere |

## GitHub Copilot and VS Code adapter impact

GitHub Copilot compatibility should use:

- a thin `.github/skills/<name>/SKILL.md` entrypoint;
- canonical V10 `.devkit/skills/` procedures;
- frontmatter limited to supported fields;
- no automatic subagent or MCP execution claim;
- no external installer or paid service by default;
- project-stack detection before activation.

The Antigravity and VoltAgent catalogs can support discovery, but Copilot runtime loading and skill behavior remain unverified until a real VS Code/Copilot test.

mini-SWE-agent has no demonstrated VS Code/GitHub Copilot-native runtime
integration. A future Copilot-facing thin skill could explain bounded issue
execution, but it must still launch the approved CLI/API as external
orchestration and must not imply Copilot-enforced sandboxing or approval.
VS Code/Copilot runtime discovery, command permissions and sandbox behavior
remain unverified.

MotionSites compatibility is weaker: its official plugin is Claude-oriented,
and its MCP page documents Claude/Claude Code, Cursor and Codex setup. It does
not demonstrate native VS Code/GitHub Copilot, Kiro or OpenCode integration.
A future adapter must remain an external/read-only reference layer unless a
runtime test proves otherwise.

## Kiro, Claude, Codex, Cursor, Antigravity and OpenCode

Repository declarations:

- Antigravity/AAS README identifies compatibility targets;
- individual skill metadata may declare supported targets;
- CLI/install behavior may differ by scope and directory.

V10 rule:

- keep canonical Markdown portable;
- add thin adapter projections;
- verify each host separately;
- do not claim native subagent delegation;
- do not claim automatic skill application;
- preserve human approval and permission policy.

For mini-SWE-agent, only external CLI/API orchestration is currently
supported as a planning posture. Native skill, subagent, hook or workflow
behavior is unverified for Kiro, Claude Code, Codex, Cursor and OpenCode.

## Curated bundle proposal

A first approved bundle can be limited to 12 skills:

1. `rag-observability-evals`
2. `llm-evaluation`
3. `ai-prompt-regression-testing`
4. `multi-agent-patterns`
5. `mcp-dependency-drift-audit`
6. `llm-app-security`
7. `gha-security-review`
8. `python-testing-patterns`
9. `property-based-testing`
10. `testing-qa`
11. `postgresql`
12. `agent-memory-systems`

Optional later batch:

- `docker-expert`
- `kubernetes-deployment`
- `vercel-deployment`

Project Aegis procedures are not part of this initial skill bundle. They
require a separate, approved integration pass that preserves V10 canonical
paths and does not install Aegis directories or scripts.

VibeRaven procedures are not part of this initial skill bundle. They require
a separate implementation approval, provider-detection profile and runtime
compatibility test. No upstream CLI, MCP server or repair tool is automatically
installed.

ECC procedures are not part of this initial skill bundle. A future integration
must use selected, source-pinned and license-reviewed skills only. Hooks,
memory, continuous learning and AgentShield remain opt-in and require separate
security and runtime approval.

GodMode procedures are not part of this initial skill bundle. A future
integration must select the five-phase workflow, grounding, routing, review
and evidence patterns first; it must not copy all 33 upstream skills or
host-specific hooks as an unconditional bundle.

GitHub Spec Kit procedures are not part of this initial bundle. A future
integration must adapt the V10 canonical specification/process artifacts, not
install the CLI ecosystem, community components or MCP runtime by default.

Exclude:

- `prompt-engineering` GPL-3.0-only skill until legal/compatibility review;
- offensive, destructive, paid, wallet, publishing, and hosted-service skills;
- framework-duplicating multi-agent controllers;
- MUKE-coder VibeKit;
- Easy-Vibe under its NC license;
- bulk Antigravity catalog import.

## Lightweight discovery adapter proposal

The adapter should:

- consume `skills_index.json` or a curated V10 manifest;
- search by task/category/risk/license/source;
- validate stable IDs and exact source commit;
- preview selected files;
- produce `aas-stack.json` or V10 project-profile data only if the owner approves;
- remain read-only and non-installing by default;
- defer apply/update/rollback to the V10 installer;
- never execute skill scripts during discovery.

## Installer/update strategy

For a future implementation:

- resolve all source IDs/commits;
- verify skill licenses and notices;
- preview managed files;
- backup before changes;
- preserve user edits;
- support dry-run;
- support update preview;
- block conflict or digest drift;
- support rollback;
- no automatic remote update;
- no publish or deployment.

## Third-party and attribution requirements

- AAS root: MIT code; CC BY 4.0 original docs; mixed third-party terms.
- per-skill notice, upstream commit and license are mandatory.
- CC-BY skill additions require attribution.
- GPL skill requires separate review.
- MUKE-coder: no license detected.
- Easy-Vibe: CC BY-NC-SA 4.0; noncommercial and share-alike restrictions.
- Taste: MIT; preserve notice and script/security caveats.
- Vercel: MIT repository license; provider SDK/data terms remain separate.
- VoltAgent: mixed upstream/source licenses require per-skill review.
- Project Aegis: Apache-2.0; preserve applicable `LICENSE` and `NOTICE`
  attribution; honor `TRADEMARKS.md`; check nested third-party sources and
  scripts per skill; no affiliation or endorsement claim.
- VibeRaven: root and current wrapper/MCP package metadata are MIT; preserve
  copyright/license text. Verify per-package and transitive third-party terms,
  including the Apache-2.0 `@viberaven/sessions` package and any upstream
  notices if it is reused.
- ECC: root and `ecc-universal` package metadata are MIT; preserve copyright
  and permission notices. The separate AgentShield package/source is MIT.
  Review its Node dependencies, lifecycle scripts, third-party assets and ECC
  hosted/commercial features; no ECC Tools or ECC Pro license is assumed.
- GodMode: MIT with Copyright (c) 2026 David. Preserve the upstream copyright
  and permission notice for reused source or substantial skill adaptations.
  Review third-party pattern/code provenance and any referenced licence before
  copying implementation text.
- GitHub Spec Kit: MIT; preserve GitHub, Inc.'s copyright and permission notice.
  Review Python/transitive dependencies, MCP, shell/PowerShell event hooks and
  every community component before reuse or installation.
- mini-SWE-agent: MIT; preserve the Copyright (c) 2025 Kilian A. Lieret and
  Carlos E. Jimenez notice and permission text. Review LiteLLM, OpenAI,
  Pydantic, Typer, Rich, Textual, Datasets, Tenacity and optional
  SWE-ReX/Modal/Contree dependencies before adoption. Pin the package/release
  and upstream source commit; review Docker/Podman/Singularity/Apptainer,
  gateway and hosted-provider terms separately.
- MotionSites: repository has mixed rights. Preserve the MIT copyright and
  permission notice for any MIT-designated source reuse; do not copy, vendor
  or redistribute Web Builder `examples` prompts or referenced `media` as a
  collection. MotionSites prompt/code/media use remains subject to current
  public Terms and subscription/lifetime-plan conditions. Studio/MCP/privacy
  terms, account data, hosted providers and third-party media/model terms
  require separate review and may not be assumed compatible with commercial
  V10 redistribution.
- Uiverse Galaxy: root repository is MIT with Copyright (c) 2023 Uiverse.io.
  Preserve that notice and the MIT permission text for substantial reuse or
  adapted source. Preserve original creator and Uiverse provenance for selected
  components even though upstream attribution is described as appreciated rather
  than mandatory. Recheck embedded assets, external fonts/images/scripts, source
  filenames and Uiverse page metadata for per-file third-party rights and
  provenance before reuse.
- GetLayers: governed by GetLayers Terms of Use, plan terms, Studio content terms,
  AI-provider terms and Privacy Policy; no root MIT-style source licence was
  inspected for the premium provider. Preserve account/plan restrictions,
  fair-use limits and no redistribution of the prompt or media library.
  Generated Studio outputs may be user-owned only to the legally protectable
  extent and remain subject to AI-provider and remixed-library restrictions.
  No premium prompt, source, template, video, scene or library asset may be
  copied into V10. Recheck terms, provider/model terms and credit/plan conditions
  at implementation approval.
- Aceternity UI: public terms/license permit finished personal/commercial
  end products and modification, but prohibit redistribution of the Item or
  derivative source files as stock/marketplace themes/templates and prohibit
  selling or distributing derivative items on a marketplace. Preserve per-item
  third-party licence terms and Aceternity/author provenance. Free components
  remain separate from All-Access premium license eligibility. No premium source
  or generated registry catalogue may be copied into V10. Recheck current terms
  and active team/license scope before implementation.
- ThreeUI: public Community application/code, package and ThreeUI-authored
  Community imagery are MIT with Copyright (c) 2026 Meng To. Preserve the MIT
  notice, asset licenses, SIL OFL 1.1 font notices and bundled Three.js MIT
  notices. External catalog previews/media and CDN content are not covered by
  the repository MIT grant. Pro/Beta source is deliberately excluded and remains
  account-entitled; no public license or redistribution right is established
  by this audit. Never copy Pro source, premium assets or refreshable
  credentials into V10. Recheck current npm/package provenance and website terms
  before implementation approval.
- gluestack: public repository and documentation identify gluestack-ui as MIT
  with Copyright (c) 2026 GeekyAnts. Preserve package/repository MIT notices
  and third-party peer dependencies. Free screen prompts and Pro commercial
  screen access are subject to gluestack plan terms; patterns may not be
  resold as a kit, and paid MCP/Studio entitlements may not be redistributed.
  MCP keys, account data and Studio exports remain credentials/confidential
  project content as applicable. Recheck exact package, screen and Studio terms
  before implementation or purchase approval.

## Exact current artifacts

Created by this audit:

- [`docs/audits/CONSOLIDATED-ECOSYSTEM-INTEGRATION-AUDIT.md`](./CONSOLIDATED-ECOSYSTEM-INTEGRATION-AUDIT.md)

This consolidated audit was updated on 2027-01-01 to add the source-pinned
mini-SWE-agent v2 assessment and retain the V6 candidate-history baseline.

This consolidated audit was also updated on 2027-01-01 to add MotionSites as
an optional external design-reference/provider candidate; no MotionSites
implementation, package, MCP, Studio or media integration is approved.

This consolidated audit was also updated on 2027-01-01 to add Uiverse Galaxy
as an optional curated component-adaptation source; no Galaxy archive, package,
adapter or runtime integration is approved.

This consolidated audit was also updated on 2027-01-01 to add GetLayers as an
optional premium external design-provider candidate; no subscription, MCP,
source, Studio generation or implementation is approved.

This consolidated audit was also updated on 2027-01-01 to add Aceternity UI
as an optional React/shadcn component-provider candidate; no registry merge,
CLI/MCP setup, premium API key or implementation is approved.

This consolidated audit was also updated on 2027-01-01 to add ThreeUI as an
optional 3D/WebGL provider candidate; no npm install, MCP/CLI setup, Pro
entitlement or implementation is approved.

This consolidated audit was also updated on 2027-01-01 to add gluestack as an
optional mobile screen and gluestack-ui provider candidate; no package install,
MCP key, paid pattern, Studio export or implementation is approved.

Existing related audits:

- [`AI Engineering Capability Audit`](./AI-ENGINEERING-CAPABILITY-AUDIT.md)
- [`VoltAgent Skills Integration Audit`](./VOLTAGENT-SKILLS-INTEGRATION-AUDIT.md)
- [`Vercel Vibe Platform Integration Audit`](./VERCEL-VIBE-PLATFORM-INTEGRATION-AUDIT.md)

No implementation or project file modification is approved by this audit.
