# AI Engineering Capability Audit

## Audit scope

This audit inspects the repository as implemented. It does not infer support from directory names or documentation wording alone.

Repository state at audit:

- Package/toolkit version: `0.2.0-alpha.1`
- Git worktree contains pre-existing Phase 8 documentation and validation changes.
- The GitHub Copilot adapter is registered as `unverified`.
- Local validation evidence:
  - `npm test`: 19 tests passed.
  - Python contract suite: 34 tests passed.
  - Static validator: 19 PASS, 0 FAIL, 1 WARNING, 2 NOT TESTED.

## Executive result

V10 already contains a limited, reusable AI-feature foundation:

- a logical AI Engineer role;
- one AI feature-development skill;
- general security, testing, architecture, deployment, and operations skills/workflows that can be composed for an AI project;
- project discovery and stack detection contracts that are designed to remain stack-neutral.

It does not currently implement a complete AI Engineering domain. There is no AI-specific project-profile activation, RAG pipeline procedure, vector/provider registry, AI evaluation gate, MCP/tool integration procedure, AI observability contract, or AI production provider/fallback implementation evidence.

The result is not to add a parallel AI toolkit. It is to extend the existing canonical modules and reuse the existing V10 lifecycle and governance.

## Existing implementation evidence

### AI role

[AI Engineer](../../.devkit/agents/ai-engineer.md) is registered in [module registry](../../.devkit/config/module-registry.yaml) and has the required role sections. It covers model/task fit, data boundaries, bounded integration, evaluation, fallback, observability, and high-impact escalation.

This is a capability definition, not evidence that a host agent automatically invokes an AI Engineer.

### AI skill

[AI Feature Development](../../.devkit/skills/ai-feature-development.md) is the only dedicated AI implementation skill. It covers:

- choosing AI only for a validated need;
- mapping data and trust boundaries;
- constraining output and authority;
- timeout/fallback;
- representative/adversarial/privacy/latency/cost evaluation;
- prompt-injection and secret/tool-overreach risks.

The skill is registered with high risk and depends on requirements engineering and security threat modeling.

### Reusable non-AI modules that can support AI work

The following existing modules are relevant and should be reused:

- [Project Discovery](../../.devkit/skills/project-discovery.md)
- [Requirements Engineering](../../.devkit/skills/requirements-engineering.md)
- [Specification Writing](../../.devkit/skills/specification-writing.md)
- [Architecture Design](../../.devkit/skills/architecture-design.md)
- [Database Modeling](../../.devkit/skills/database-modeling.md)
- [API Design](../../.devkit/skills/api-design.md)
- [Security Threat Modeling](../../.devkit/skills/security-threat-modeling.md)
- [Automated Testing](../../.devkit/skills/automated-testing.md)
- [Code Review](../../.devkit/skills/code-review.md)
- [Performance Optimization](../../.devkit/skills/performance-optimization.md)
- [CI/CD](../../.devkit/skills/ci-cd.md)
- [Deployment](../../.devkit/skills/deployment.md)
- [Production Readiness](../../.devkit/skills/production-readiness.md)
- [Maintenance and Incident Response](../../.devkit/skills/maintenance-incident-response.md)

These modules provide useful scaffolding but do not define AI-specific acceptance thresholds or evidence.

### Existing workflows

The 13 registered workflows include [new project](../../.devkit/workflows/new-project.md), [new feature](../../.devkit/workflows/new-feature.md), [architecture review](../../.devkit/workflows/architecture-review.md), [security audit](../../.devkit/workflows/security-audit.md), [testing](../../.devkit/workflows/testing.md), [deployment](../../.devkit/workflows/deployment.md), [release](../../.devkit/workflows/release.md), and [incident response](../../.devkit/workflows/incident-response.md).

This is reusable composition infrastructure. It does not contain RAG, agent, model-evaluation, provider-routing, or AI-operations stages.

### Existing adapters and prompts

GitHub Copilot is the only adapter with an implementation-level projection:

- `.github/copilot-instructions.md`
- six portable skill entrypoints
- four custom agent profiles
- eight Local-harness prompt files

There is no AI-specific Copilot skill, custom agent, or prompt. The existing AI Engineer is canonical-only and is not a Copilot custom-agent profile. The existing Copilot adapter is also explicitly runtime-unverified.

Future adapter targets are planning entries only.

### Existing configuration

The universal core has:

- project detection and owner-confirmed profiles;
- module, capability, stack, quality-gate, and permission registries;
- explicit human approval and secret protection;
- evidence status values;
- sequential fallback and one-integrator orchestration;
- deny-by-default network and secret access.

These are strong integration foundations, but AI-specific capability IDs, findings, gates, and provider/stack hints are absent.

## Capability gap matrix

| Domain | Existing evidence | Gap / audit status |
|---|---|---|
| LLM application engineering | AI Engineer and AI Feature Development | General but incomplete: no provider abstraction, prompt lifecycle, output schema, cost/latency budgets, or model-selection criteria |
| RAG architecture | Generic database/API/architecture skills | Missing: ingestion, parsing, cleaning, chunking, embeddings, vector storage, retrieval, reranking, grounding, citations, and RAG evaluation |
| Embeddings and vector databases | Generic database modeling only | Missing: embedding lifecycle, index schema, reindexing, deduplication, dimensionality, metadata, tenant isolation, and vector-provider adapters |
| Semantic and hybrid search | No implementation evidence | Missing |
| AI agents and multi-agent orchestration | Generic task orchestration | Missing: agent state, tool authority, loop bounds, delegation boundaries, human approval, traceable agent handoffs |
| Tool calling and MCP | MCP appears only as a future compatibility question | Missing: MCP/tool allowlists, schemas, approval, retries, idempotency, and secret boundaries |
| AI-powered business applications | No implementation evidence | Missing: product-pattern requirements and testable application-specific workflows |
| AI workflow automation | Generic workflows | Missing: probabilistic step contracts, confidence/uncertainty, human review, and automation rollback |
| Multimodal AI | No implementation evidence | Missing |
| Fine-tuning/model adaptation | No implementation evidence | Missing |
| AI evaluation/testing | Generic automated testing | Missing: golden sets, graders, rubric/groundedness checks, drift, adversarial suites, latency/cost thresholds, and evidence schemas |
| AI security/privacy/guardrails | Generic security skill plus prompt-injection one-line coverage | Missing: threat model, PII treatment, prompt/data isolation, output guardrails, abuse controls, red-team procedure |
| AI observability | Generic deployment/operations evidence | Missing: model/provider traces, spans, retrieval diagnostics, hallucination signals, cost/latency/error metrics |
| Routing/fallback/provider abstraction | No implementation evidence | Missing |
| Production scaling of AI systems | Generic deployment/performance skills | Missing: model gateway, queue/rate limit, cache, load/capacity, concurrency, model lifecycle, and failover patterns |

## Missing AI detection and activation

The [stack registry](../../.devkit/config/stack-registry.yaml) has no AI category and no LLM, embedding, vector, MCP, or provider markers.

The [stack detector](../../src/engine/stack-detector.ts) detects languages, frameworks, databases, test systems, package managers, containers, and deployment hints. It does not detect:

- OpenAI/Anthropic/provider SDK dependencies;
- LangChain, LlamaIndex, or other orchestration dependencies;
- local model runtimes;
- vector libraries or database extensions;
- MCP configuration/tool manifests;
- RAG/agent source patterns;
- evaluation/observability packages.

Consequently, ordinary projects are not incorrectly forced to use AI today, but AI projects also cannot be identified automatically. The existing project profile has no domain-activation section, so the installer cannot reveal or install only relevant AI modules based on evidence.

## Quality-gate gaps

[Quality gates](../../.devkit/config/quality-gates.yaml) cover repository validation, tests, builds, lint, security, migrations, and deployment. It has no evidence gates for:

- retrieval relevance or groundedness;
- citation correctness;
- evaluation-set pass thresholds;
- hallucination/refusal behavior;
- prompt-injection resistance;
- privacy/PII checks;
- latency and token/cost budgets;
- provider fallback;
- model drift or rollback;
- production tracing and monitoring.

This is a critical gap because generic tests can pass while an AI behavior remains unacceptable.

## Skill and workflow gaps

Existing tests hard-code the 23-skill and 13-workflow inventories. New modules must update the canonical registry and validator expectations deliberately; otherwise they would break contract validation.

No dedicated AI workflow currently exists. The existing `new-feature`, `architecture-review`, `security-audit`, `testing`, `deployment`, and `incident-response` workflows are the correct reuse points, but AI-specific procedures are not referenced or composed.

## Provider gap

No provider or vector-store adapter implementation or registry exists for:

- Qdrant;
- Pinecone;
- Weaviate;
- Chroma;
- PostgreSQL pgvector.

The adapter compatibility model contains MCP only as a compatibility question for future agent platforms. It does not define an MCP tool contract or lifecycle.

## Duplicates and contradictions

No confirmed duplicate AI authority was found.

Potential unification points:

- AI governance can remain in the core and security/threat-modeling modules.
- AI implementation detail should extend the existing AI Engineer/AI Feature Development area.
- Existing architecture, testing, deployment, and operations workflows should remain the integration points.
- Provider-specific instructions should remain optional adapter/domain configuration, not canonical stack defaults.

No implementation change should duplicate approval, secret, or rollback policy inside AI modules.

## Unverified or unsupported claims

- Copilot runtime discovery and behavior are unverified.
- Cross-OS installer behavior is unverified by hosted evidence.
- None of the listed AI providers or vector stores is implemented or tested.
- The repository does not prove an MCP runtime integration.
- No model vendor, SDK, fine-tuning platform, embedding provider, reranker, or observability vendor is selected.
- Synthetic stack fixtures prove detection/installation concepts only; they do not prove AI application behavior.

## Findings

| ID | Severity | Evidence | Affected file | Required action | Status |
|---|---|---|---|---|---|
| AI-AUD-001 | CRITICAL | One generic AI feature skill is present, but no RAG/agent/evaluation/observability production procedures exist | `.devkit/skills/` | Add a bounded modular AI domain and measurable acceptance gates | FAIL |
| AI-AUD-002 | HIGH | Stack registry and detector have no AI or vector/provider detection | `.devkit/config/stack-registry.yaml`, `src/engine/stack-detector.ts` | Add optional detection hints and an owner-confirmed AI-domain activation profile | FAIL |
| AI-AUD-003 | HIGH | Quality-gate registry has no AI behavior, retrieval, privacy, cost, or fallback gate | `.devkit/config/quality-gates.yaml` | Add optional AI gate IDs without forcing ordinary projects | FAIL |
| AI-AUD-004 | HIGH | No RAG workflow covers ingestion through grounded response and evaluation | `.devkit/workflows/` | Add or extend workflows; reuse existing architecture/testing/security/deployment modules | FAIL |
| AI-AUD-005 | HIGH | No MCP/tool-calling or agent loop contract exists | `.devkit/agents/`, `.devkit/skills/`, `.devkit/core/` | Define tool allowlists, bounded loops, state, approval, and handoffs | FAIL |
| AI-AUD-006 | HIGH | No provider/vector adapters or optional provider registry are implemented | `.devkit/config/`, `src/engine/` | Add provider metadata only where owner-confirmed; do not implement runtime SDKs unless separately approved | FAIL |
| AI-AUD-007 | MEDIUM | Prompt-injection and secret/tool risks appear only in general AI feature/security text | `.devkit/skills/ai-feature-development.md`, `.devkit/skills/security-threat-modeling.md` | Add an explicit AI threat-model/evaluation skill and test fixtures | FAIL |
| AI-AUD-008 | MEDIUM | Copilot has no AI-specific discoverable skill or prompt | `.github/skills/`, `.github/prompts/` | Add one AI-discovery skill and optional workflow prompts only after runtime evidence | WARNING |
| AI-AUD-009 | MEDIUM | Copilot/runtime and provider support remain unverified | `.devkit/config/agent-registry.yaml`, docs | Preserve unverified statuses and require integration evidence | WARNING |
| AI-AUD-010 | LOW | Existing AI and generic modules are well registered and reference resolves | `.devkit/config/module-registry.yaml` | Preserve IDs and reuse existing architecture | PASS |
| AI-AUD-011 | LOW | Existing test suite passes 34 Python and 19 Node installer tests | `tests/` | Preserve baseline and add focused AI domain contract tests | PASS |

## Proposed minimal integration plan

Approval is requested before structural changes. A minimal implementation should extend the existing V10 modules rather than create a new toolkit.

1. **Add one AI-domain activation contract**
   - Add an optional owner-confirmed AI profile section or domain configuration.
   - Extend project detection with evidence-only AI findings and no automatic infrastructure installation.
   - Ordinary projects remain unchanged unless evidence and owner confirmation activate the domain.

2. **Reuse existing roles and add only essential AI skills**
   - Reuse AI Engineer, Architect, Database Architect, Security Engineer, QA, Performance Engineer, DevOps, and SRE.
   - Create a small set of canonical skills rather than one file per slogan:
     - RAG and retrieval engineering;
     - AI agents, tool calling, and MCP;
     - AI evaluation and test data;
     - AI security, privacy, guardrails, and observability;
     - model adaptation/fine-tuning and multimodal workflows, if the scope is confirmed.
   - Extend [AI Feature Development](../../.devkit/skills/ai-feature-development.md) if narrower is sufficient.

3. **Reuse existing workflows; add only missing AI workflow modules**
   - Add an AI feature workflow or explicit branches in `new-feature.md`.
   - Add RAG pipeline and AI agent/application workflows only if the reusable catalog requires standalone procedures.
   - Compose existing architecture, testing, security, deployment, release, and incident workflows rather than duplicating them.

4. **Add provider-neutral provider metadata**
   - Register optional RAG provider names and capabilities without dependencies or SDK assumptions.
   - Keep Qdrant, Pinecone, Weaviate, Chroma, and pgvector as owner-selected providers.
   - Keep MCP/tool schemas as declarations until an adapter or runtime proves the integration.

5. **Add AI quality gates**
   - Retrieval/grounding/citation;
   - evaluation thresholds;
   - prompt-injection/privacy;
   - latency/token/cost;
   - fallback and observability.
   - Make them applicable only to projects activated by AI-domain evidence.

6. **Extend validation and fixtures**
   - Update registry completeness and count assertions only as modules are genuinely added.
   - Add a synthetic AI/RAG project profile and provider-neutral fixtures.
   - Test no-AI projects remain unaffected.
   - Test optional providers, tenant isolation, reindex, fallback, approval, and citation behavior contractually.

7. **Add only one minimal Copilot adapter entrypoint first**
   - Prefer a discoverable AI engineering skill entrypoint that links to canonical AI modules.
   - Do not add independent subagents or unsupported runtime claims.

## Approval checkpoint

No AI-domain files or structural changes have been made. Please approve this minimal modular integration plan, or specify changes to the proposed skill/workflow/package boundaries, before Phase 2 implementation.
