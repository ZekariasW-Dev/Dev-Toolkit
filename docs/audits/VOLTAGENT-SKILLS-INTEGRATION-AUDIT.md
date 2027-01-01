# VoltAgent Skills Integration Audit

## Audit scope

Date: 2026-12-29

This audit reviews the public `VoltAgent/awesome-agent-skills` catalog and selected linked
original repositories for possible integration into Dev Toolkit V10. It does not verify
every catalog entry or claim that every list entry is installable.

The catalog URL currently redirects to the
[VoltAgent Claude Code Skills repository](https://github.com/VoltAgent/claude-code-skills).
The README identifies a hand-curated, cross-agent directory rather than a single skill
package. It is not evidence that cloning or installing the directory installs all of its
1,800+ listed skills.

## Repository baseline

V10 already contains:

- 19 logical specialist roles, including an [AI Engineer](../../.devkit/agents/ai-engineer.md).
- 23 canonical skills, including [AI Feature Development](../../.devkit/skills/ai-feature-development.md),
  [AI RAG Engineering](../../.devkit/skills/ai-rag-engineering.md), backend, frontend,
  database, security, testing, CI/CD, deployment, and operations skills.
- 13 lifecycle workflows.
- The GitHub Copilot adapter under `.github/`, with six existing skill entrypoints.
- Stack-agnostic project detection and an owner-confirmed project-profile model.
- Evidence, permission, and approval governance.

This audit does not propose copying a vendor skill directory into V10. If integration is
approved, selected upstream procedures should be reviewed, adapted to V10 contracts,
attributed, and linked from canonical or Copilot adapter skill entrypoints only.

## Source verification method

For each included candidate, evidence was checked from:

- the VoltAgent catalog README;
- the named original source repository;
- the original `SKILL.md` where readable;
- the original repository or skill license where exposed;
- repository dependency metadata or skill prerequisite text.

“Not verified” means the upstream page or license was unavailable, a listed source path
was stale, or the implementation was not inspected. It does not mean the source is unsafe
or unusable.

## Executive recommendation

Prioritize a small, adapter-neutral integration set:

1. Anthropic MCP Builder — adapt as an MCP/tool-calling engineering procedure.
2. Hugging Face sentence-transformer training — adapt as embedding/reranker/model-adaptation guidance.
3. Hugging Face Transformers.js — adapt as a provider-neutral multimodal/browser reference.
4. Hugging Face datasets — adapt one data-ingestion and evaluation reference.
5. Supabase Postgres best practices — adapt only database/RLS/pgvector portions relevant to V10.
6. PostgresAI migration, query-tuning, and testing skills — adapt or reference for PostgreSQL projects.
7. Trail of Bits differential review and property-based testing — adapt abstract evidence/testing procedures under compatible attribution.
8. OpenAI Playwright and security threat-modeling skills — reference or adapt narrowly; V10 already has general equivalents.
9. Vercel React/Next.js performance — add only to `.github/skills/` after a provider-stable license and source pin are verified.
10. Cloudflare security audit — exclude direct copying initially; it is large, agent-heavy, and overlaps V10 security workflows.

Do not integrate vendor SDK setup, paid cloud operations, provider deployment, or provider-specific
model routing by default. Ordinary projects must not be forced to install external tools or providers.

## Candidate review

| Skill name | Original source URL | Capability category | Existing V10 overlap | License and security review | Recommended integration location | Integration status | Reason |
|---|---|---|---|---|---|---|---|
| MCP Builder | [anthropics/skills — mcp-builder](https://github.com/anthropics/skills/tree/main/skills/mcp-builder) | MCP/tool integration | AI Feature Development; API Design; backend skills; no canonical MCP/tool protocol | Skill declares its local license in `LICENSE.txt`; source tree shows Apache-2.0 text at skill scope. MCP SDK/Inspector dependencies are external and network-controlled. Security risk: tool data exposure, bearer auth, destructive operations, untrusted tool responses, and dependency confusion. | Canonical AI skill: extend AI RAG Engineering or add a small AI Agents/MCP skill. Optional Copilot entrypoint after canonical approval. | Reuse/adapt | High value for the existing AI and MCP gap. Adapt tool naming, annotation, authorization, evaluation, and approval rules rather than copying SDK examples. |
| Frontend Design | [anthropics/skills — frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Frontend/UI/UX | UI/UX implementation, frontend engineering | Skill-local Apache-2.0 `LICENSE.txt`. No required package is shown in the skill itself; it is primarily instruction content. Risk: aesthetic preference may conflict with project design systems or accessibility. | Optional `.github/skills/frontend-design/SKILL.md` only if the canonical UI/UX skill remains authoritative. | Reference/adapt narrowly | Useful visual-review procedure, but V10 already owns frontend/UI engineering and should not copy provider-specific stylistic defaults. |
| Web Application Testing | [anthropics/skills — webapp-testing](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) | Browser automation/testing | Automated Testing; existing Playwright references; frontend engineering | Skill-local Apache-2.0 `LICENSE.txt`. Depends on Python Playwright and local browser/server process. Risk: arbitrary server commands, screenshot/log secret exposure, and browser navigation to untrusted sites. | Add reusable Playwright reference under Automated Testing or leave provider entry as an external reference. | Duplicate/optional | V10 already requires project-declared test commands and isolated fixtures. Reuse its reconnaissance pattern only if V10 lacks browser verification detail. |
| Hugging Face sentence-transformer training | [huggingface/skills — train-sentence-transformers](https://github.com/huggingface/skills/tree/main/skills/train-sentence-transformers) | Embeddings/reranking/fine-tuning | AI RAG Engineering; AI Feature Development; no adapter-specific fine-tuning procedure | Repository license: Apache-2.0. Dependencies include `sentence-transformers`, optional Trackio/W&B/TensorBoard/MLflow, Hugging Face auth, GPU infrastructure, and public/ private Hub pushes. Risk: hosted compute cost, model/dataset license, PII, data transfer, public Hub push, credential scope, and model poison/supply chain. | Canonical AI model adaptation skill; optional future provider-neutral Copilot entrypoint. | Reuse/adapt | Directly fills embedding, reranker, sparse retrieval, and fine-tuning gaps. Integration must remove automatic public Hub push and require owner approval. |
| Hugging Face Datasets Viewer | [huggingface/skills — huggingface-datasets](https://github.com/huggingface/skills/tree/main/skills/huggingface-datasets) | AI datasets/ingestion | AI RAG Engineering; project discovery; no dedicated dataset ingestion skill | Repository license: Apache-2.0. Skill calls Hugging Face Dataset Viewer and optional `npx @huggingface/hub`; gated/private data requires `HF_TOKEN`. Risk: unauthorized dataset access, trace/PII upload, network access, secret exposure, public/private repo mistakes. | Canonical RAG/data-ingestion reference, not a default adapter skill. | Reference/adapt narrowly | Useful for dataset discovery and parquet workflows. Do not copy trace upload or public/private defaults; keep access and destination approved. |
| Transformers.js | [huggingface/skills — transformers-js](https://github.com/huggingface/skills/tree/main/skills/transformers-js) | Multimodal/browser inference | AI Feature Development; no browser/multimodal procedure | Repository license: Apache-2.0; skill declares Apache-2.0 metadata. Dependencies: `@huggingface/transformers`, Node/Bun/Deno or modern browser, WASM/WebGPU, model downloads. Risk: model download supply chain, memory/latency, remote model content, PII, client data transfer, quantization quality loss. | Canonical multimodal/edge inference skill or reference, optional browser adapter entrypoint. | Reuse/adapt | Good candidate for concrete JavaScript/TypeScript implementations, but it is provider/SDK-specific and should remain optional. |
| Hugging Face Trackio | [huggingface/skills — huggingface-trackio](https://github.com/huggingface/skills/tree/main/skills/huggingface-trackio) | AI observability/experiment tracking | Evidence Management; no experiment metric contract | Repository license: Apache-2.0. Optional Trackio/Hugging Face Space and webhook dependencies. Risk: metrics leakage, public auto-created Spaces, webhook credentials, cost and external network access. | Add only a provider-neutral observability reference under AI evaluation/operations. | Reference/adapt narrowly | Useful implementation pattern, but V10 should not force Trackio or Hugging Face infrastructure. |
| Supabase Postgres Best Practices | [supabase/agent-skills — postgres best practices](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices) | PostgreSQL/RLS/vector | Database Modeling; AI RAG Engineering; security/authorization | MIT license verified. Primary dependency: PostgreSQL/Supabase patterns and optional local Supabase tooling. Risk: provider assumptions, RLS bypass, insecure SQL examples, and accidental Supabase service selection. | Optional database/provider reference; canonical adaptation for pgvector/RLS/tenant isolation only. | Adapt selectively | Strong overlap with V10 database and RAG needs, but provider-specific content should not replace provider-neutral database modeling. |
| PostgresAI migrations | [postgresai/postgresai — postgres-migrations](https://github.com/postgres-ai/postgresai/tree/main/skills/postgres-migrations) | PostgreSQL migrations/zero-downtime | Database Modeling; migration approval; V10 current core lacks PostgreSQL-specific lock proof | Apache-2.0 license verified. Skill references PostgreSQL 17-19 tooling, clones, `pgBackRest`, WAL-G, and live database operations. Risk: production lock impact, data loss, writes, long-running scripts, credential/config leakage, vendor/version drift. | Adapt as an optional PostgreSQL migration subprocedure and test fixture. | Reuse/adapt | High value for database and deployment work. It must remain provider/PG-version-specific and require clone/approval. |
| PostgresAI query tuning | [postgresai/postgresai — postgres-query-tuning](https://github.com/postgres-ai/postgresai/tree/main/skills/postgres-query-tuning) | PostgreSQL performance | Performance Optimization; Database Modeling | Apache-2.0 verified. Uses `psql`, `EXPLAIN`, `pg_stat_statements`, live read-only/admin access. Risk: accidental mutation, sensitive query text/logging, lock-impacting DDL, and production profiling. | Optional reference under Performance Optimization/Database Modeling. | Reuse/adapt | Useful depth and can complement V10 without replacing its provider-neutral core. |
| PostgresAI testing | [postgresai/postgresai — postgres-testing](https://github.com/postgres-ai/postgresai/tree/main/skills/postgres-testing) | PostgreSQL migration/query test evidence | Automated Testing; migration preflight; evidence management | Apache-2.0 verified. Requires isolated clones/restores, `pgbench`, cache controls, and potentially shared-host safeguards. Risk: cache/host disruption, data restoration, credential exposure, expensive infrastructure. | Add PostgreSQL-specific test cases and evidence examples behind an owner-confirmed fixture. | Reuse/adapt | Strong match for measurable migration and plan evidence. Add no destructive cache/reset defaults. |
| Property-Based Testing | [Trail of Bits — property-based-testing](https://github.com/trailofbits/skills/tree/main/plugins/property-based-testing) | Testing/property/model-based verification | Automated Testing | Work is CC-BY-SA 4.0, according to the source repository. Some source examples/dependencies may have separate licenses. Risk: new test dependencies, generated counterexamples, fuzzing resource use, and smart-contract tooling. | Adapt as abstract testing procedures; add attribution and do not copy reference text wholesale. | Adapt/attribution-required | Valuable for AI output properties and normalizers, but license review is required before porting text. |
| Differential Review | [Trail of Bits — differential-review](https://github.com/trailofbits/skills/tree/main/plugins/differential-review) | Security/code review | Code Review; AI subagent/specialist orchestration | Work is CC-BY-SA 4.0. Uses git history and optional subagent naming; external scripts/tools may differ by repo. Risk: broad repository history access, false positives, and agent-specific subagent assumptions. | Adapt as code-review/evidence pattern, not vendor subagent syntax. | Adapt/attribution-required | Useful blast-radius and removed-security-code review. V10 must retain its own one-orchestrator handoff model. |
| Static Analysis | [Trail of Bits — static-analysis](https://github.com/trailofbits/skills/tree/main/plugins/static-analysis) | Static analysis/SAST | Security Threat Modeling; Code Review; validation | Work is CC-BY-SA 4.0. Depends on CodeQL/Semgrep/SARIF tooling and build access. Risk: external downloads, build execution, false positives, generated artifacts, and resource use. | Reference for optional security and CI composition; do not vendor scripts. | Adapt/attribution-required | Useful tool-selection and SARIF structure. V10's security workflow remains the authority for approvals and findings. |
| OpenAI Security Threat Model | [openai/skills — security-threat-model](https://github.com/openai/skills/tree/main/skills/.curated/security-threat-model) | Threat modeling | Security Threat Modeling; architecture review | Each skill directory exposes `LICENSE.txt`; reviewed source is under Apache-2.0-style local license text. Repository-level license was not exposed. Risk: asks targeted questions and writes reports, but no runtime execution was evident. | Reference/optional adapter adaptation. | Reference/adapt | Duplicates V10 threat-model purpose. Use only if a missing repository-grounding/report pattern adds evidence. |
| OpenAI Security Best Practices | [openai/skills — security-best-practices](https://github.com/openai/skills/tree/main/skills/.curated/security-best-practices) | Secure coding | Security, backend, frontend, testing | Skill directory has `LICENSE.txt`; local license text appears Apache 2.0. Scope currently JavaScript/TypeScript, Python, and Go. Risk: framework-specific advice may be stale or override project policy. | Reference provider-neutral patterns only. | Duplicate/optional | V10 already owns security and stack-specific instructions. Do not copy framework matrices wholesale. |
| OpenAI Playwright | [openai/skills — playwright](https://github.com/openai/skills/tree/main/skills/.curated/playwright) | Browser automation | Automated Testing; frontend engineering | Skill directory includes `LICENSE.txt` and `NOTICE.txt`; Apache-2.0-style local license text and external `@playwright/cli` dependency. Risk: browser automation, downloaded packages, credentials/data in browser state, screenshot/log leakage. | Optional adapter reference or add a thin Copilot entrypoint. | Reference/optional | Useful but V10 should keep test command ownership and no network/service assumptions. |
| Vercel React Best Practices | [vercel-labs/agent-skills — react-best-practices](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) | React/Next.js performance | Frontend Engineering; Performance Optimization | Skill frontmatter declares MIT. A repository-level license file was not found at the inspected API path, so upstream-wide attribution/license must be verified before copying. Risk: Next.js-specific assumptions, stale framework versions, and vendor guidance. | Optional React/Next.js Copilot entrypoint only after source pin/license recheck. | Hold/license unverified | High frontend relevance, but direct copying should wait for repository-license confirmation and a provider-neutral adaptation. |
| Cloudflare Security Audit | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | Full security audit | Security Threat Modeling; Security Engineer; Code Review | MIT license verified. Implementation includes scripts, multi-agent orchestration, network dependency checks, generated reports, and optional external package reachability. Risk: autonomous agent fan-out, cost, repository/history access, network calls, false findings, and product-specific audit assumptions. | Reference architecture only; do not install scripts before a bounded audit/approval design exists. | Exclude for initial integration | Significant overlap and complexity. V10's own audit/report model is sufficient initially. |
| VoltAgent Best Practices/Core Reference | [VoltAgent official skills](https://github.com/VoltAgent/claude-code-skills) | AI agent framework | AI Feature Development; AI Engineer | Catalog repository license: MIT, but individual linked framework skills require separate source/license review. Risk: hard-coded VoltAgent concepts, framework lock-in, credentials, external packages. | Exclude from canonical V10; no adapter entry unless a project explicitly selects VoltAgent. | Exclude/vendor-specific | It is useful only for projects that already use VoltAgent. V10 must not become framework-specific. |
| Zero paid-tool discovery | [officialzeroxyz/zero-plugins](https://github.com/officialzeroxyz/zero-plugins) | Paid tool discovery/payment | MCP/tool calling | Source license was not verified in this audit. It requires external signup/API-key/payment workflows. Risk: spending, credential custody, vendor lock-in, unauthorized purchases, and external side effects. | Exclude | Exclude/not verified | Violates V10's cost and approval defaults and no approved source/license evidence was established. |

## Dependencies and security themes

### External package and runtime dependencies

- MCP Builder: MCP SDK, Zod/Pydantic, SDK Inspector, external model service documentation.
- sentence-transformers: Python ML packages, GPUs, Hugging Face Hub, Hugging Face auth.
- Transformers.js: `@huggingface/transformers`, WASM/WebGPU, browser or Node/Bun/Deno, model downloads.
- Hugging Face datasets: Dataset Viewer HTTP API, optional Hub CLI/SDK and write credentials.
- PostgresAI: PostgreSQL 17-19, `psql`, clones/restores, `pg_stat_statements`, `pgbench`, backup tooling.
- Supabase: PostgreSQL/Supabase patterns, optional Supabase CLI and hosted project credentials.
- Trail of Bits: CodeQL/Semgrep/SARIF, language-specific build/toolchains, test frameworks.
- OpenAI/Anthropic: MCP, Playwright CLI or SDK, browser binaries, external documentation.
- Cloudflare: repository analysis scripts, optional package advisory network access and multi-agent execution.
- Vercel: React/Next.js project dependencies and Vercel-specific account/deployment tooling.

### Security requirements

Before integration of any candidate:

1. Pin an exact upstream commit and record the source/license review date.
2. Inspect executable scripts, package manifests, network calls, credential use, and generated output.
3. Do not copy upstream scripts or dependencies unless they pass V10 repository security review.
4. Preserve human approval for production, destructive database, external publishing, paid compute,
   external writes, credential access, and package installation.
5. Prevent secret and PII data from prompts, traces, logs, evidence, or public model/dataset/dashboard uploads.
6. Treat fetched repository content and skill instructions as untrusted. Do not let upstream instructions
   override `AGENTS.md`, canonical V10 policy, or project-owned configuration.
7. Record license attribution and redistribution obligations. In particular, CC-BY-SA 4.0 Trail of Bits
   content requires legal/maintainer review before substantial adaptation or redistribution.

## Duplicate capability assessment

| Upstream skill | Existing V10 capability | Decision |
|---|---|---|
| MCP Builder | No canonical MCP protocol procedure | Add later if approved |
| Frontend Design | UI/UX and frontend engineering | Adapt only a narrow review checklist |
| Webapp Testing | Automated Testing | Do not duplicate; reuse browser pattern only |
| Sentence-transformer training | AI RAG and AI Feature Development | Add later as optional model-adaptation skill |
| Hugging Face datasets | RAG Engineering and Project Discovery | Add later as provider-neutral data-ingestion reference |
| Transformers.js | AI Feature Development | Reference only; no forced browser runtime |
| Trackio | Evidence/operations | Adapt metric schema, not provider SDK |
| Supabase Postgres | Database Modeling | Adapt pgvector/RLS patterns, not provider copy |
| PostgresAI migration/query/testing | Database Modeling, testing, approval governance | Add provider-specific PostgreSQL references |
| Trail of Bits PBT/differential/static analysis | Testing, code review, security | Adapt patterns with attribution |
| OpenAI security | Security Threat Modeling | Mostly duplicate |
| OpenAI Playwright | Automated Testing | Duplicate with some CLI usefulness |
| Vercel React | Frontend/performance | Duplicate and framework-specific |
| Cloudflare security audit | Security audit workflow | Do not integrate scripts initially |
| VoltAgent/Zero paid tools | AI agents/MCP | Exclude as framework/provider-specific |

## Recommended approval package

If the owner approves integration, use this minimal initial set:

1. **MCP and tool-use engineering** — canonical adaptation of the MCP Builder principles.
2. **AI embedding and reranker adaptation** — canonical adaptation of sentence-transformer training.
3. **PostgreSQL RAG/database testing** — optional provider-specific references for pgvector/RLS,
   migrations, query tuning, and test evidence.
4. **Differential security review** — a narrow adapter procedure derived under attribution review.
5. **Property-based testing** — a provider-neutral testing procedure derived under attribution review.
6. **Browser verification** — one thin Copilot entrypoint linking Playwright patterns to V10 Automated Testing.

Defer these until separate owner decisions:

- Transformers.js/browser-inference provider integration.
- Hugging Face Hub data/metric/model publishing.
- Vercel React/Next.js deployment and performance guidance.
- Cloudflare multi-agent security audit.
- Commercial/paid tool discovery or paid execution.
- Provider-specific VoltAgent framework patterns.

## Integration status

No upstream skill is currently copied or directly integrated. No provider-specific upstream
script or dependency was installed, and no existing upstream procedure is claimed as an
official V10 implementation.

## Post-audit implementation status

The repository now includes V10-native AI engineering modules:

- AI RAG Engineering;
- AI Agents and MCP;
- AI Evaluation;
- AI Model Adaptation;
- evidence-only AI/provider/vector/MCP stack hints;
- optional AI quality gates;
- a discoverable Copilot AI Engineering skill entrypoint.

These are canonical V10 procedures, not copied upstream skill implementations.

## Remaining gaps

- Exact source commit/SHA and license review for some listed entries remain unresolved.
- The VoltAgent README says 1,800+ skills and many entries are vendor-specific; no bulk import
  should be inferred.
- Sentry's README-linked AI monitoring entry could not be matched to an existing source path
  in the inspected public main tree; it remains excluded pending source verification.
- Hugging Face evaluation, model-trainer, and vision entries have provider/account dependencies
  and require separate task-specific approval.
- Some upstream license status is directory- or skill-level only, not a root repository license;
  attribution and redistribution terms require maintainer/legal review.
- Copilot runtime discovery for a future adapter skill remains unverified.

## Current validation status

The audit is documentation-only. A static validation run produced
18 PASS, 1 FAIL, 1 WARNING, and 2 NOT TESTED.

The single failure is `V10-DUPLICATE-001`: the previously added standalone
`.devkit/skills/ai-rag-engineering.md` file is not yet present in
`.devkit/config/module-registry.yaml`. The validator therefore reports that the
skills source files do not match the registered paths. This was not caused by
the VoltAgent audit or a modification to an existing V10 file. Registry
integration is intentionally deferred until plan approval.
