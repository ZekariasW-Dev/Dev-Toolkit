# AI RAG Engineering

## Purpose

Design and implement retrieval-augmented generation only when retrieved project evidence can improve a bounded AI task. Preserve source provenance, tenant isolation, access control, grounded responses, measurable quality, and safe fallback.

## Trigger conditions

Use for document ingestion, semantic or hybrid retrieval, embeddings, vector storage, reranking, grounded LLM answers, source citations, knowledge assistants, document intelligence, or RAG reindexing.

## Required context

User task and approval owner; document inventory and provenance; data classification; tenant and access-control model; approved embedding/model/reranker/vector providers; chunking and freshness requirements; query latency and cost targets; evaluation set; and fallback behavior.

## Inputs and outputs

Input: source documents or content streams, authorization policy, retrieval requirements, and quality thresholds.

Output: ingestion and parsing plan, cleaning/chunking policy, embedding/index design, retrieval/reranking plan, citation format, evaluation report, reindex and rollback procedure, monitoring plan, and explicit provider exclusions.

## Execution procedure

1. Confirm that RAG is necessary and compare deterministic search, existing knowledge access, and direct LLM alternatives.
2. Inventory source owners, formats, classification, freshness, deletion requirements, and retrieval authorization. Stop if tenant or document access cannot be represented safely.
3. Define document identity and metadata before ingestion. Prevent duplicate processing through stable content or document hashes and record source revision.
4. Parse and clean each format without silently changing meaning. Preserve page, section, heading, timestamp, source, and tenant metadata where available.
5. Choose chunk boundaries from the document structure and declared query behavior. Record chunk size, overlap, content exclusions, and metadata inheritance; do not assume a universal chunk size.
6. Select an embedding model and vector provider only from observed project evidence or owner approval. Treat provider SDK, model choice, and hosted data transfer as explicit decisions.
7. Design indexes and metadata filters for tenant, document class, source, revision, language, region, and access scope. Tenant filtering must be enforced at retrieval time and tested independently of prompt instructions.
8. Implement ingestion idempotently with batch limits, retry classification, deduplication, quarantine, and resumable checkpoints. Retries must not create duplicate live chunks or citations.
9. Implement retrieval using declared semantic, keyword, or hybrid behavior. Apply metadata and authorization filters before ranking; exclude inaccessible or stale content.
10. Add reranking only when measured retrieval quality or ranking requirements justify its latency and cost.
11. Ground the response in retrieved evidence. Return citations or source references, identify missing evidence, and avoid presenting uncertain text as verified fact.
12. Evaluate retrieval and generation separately before end-to-end assessment. Include positive, negative, tenant-isolation, permission, stale-document, malformed-document, citation, adversarial, and prompt-injection cases.
13. Add reindexing and deletion procedures with revision/alias rollout, consistency checks, rollback or forward-fix, and removal verification.
14. Add production monitoring for retrieval failures, empty or low-relevance results, citation mismatch, latency, token cost, provider limits, index freshness, and reindex health.

## Relevant tools and commands

Use only project-declared parsers, embedding/evaluation tools, vector clients, database migration tools, test commands, and cloud/admin interfaces. Provider-specific examples include Qdrant, Pinecone, Weaviate, Chroma, or PostgreSQL pgvector; none is a default.

Do not execute an external provider command or send source data to a provider without owner approval, network permission, data classification review, and provider configuration evidence.

## Validation and acceptance criteria

- Source, tenant, and document authorization are enforced before and after retrieval.
- Ingestion is idempotent and reindexing is reversible or explicitly accepted.
- Chunking, embedding, index, retrieval, reranking, and citation behavior are traceable.
- Retrieval evaluation covers relevance and refusal/empty-result behavior.
- Grounded-answer evaluation checks supported claims and citation correctness.
- Prompt-injection content in documents cannot override instructions or broaden tool/data authority.
- Stale, deleted, denied, or inaccessible content is not returned.
- Latency, token, index, and provider costs meet owner-approved thresholds.
- Missing provider, model, index, or evidence produces a truthful fallback.
- Reindex and deletion evidence is retained without secrets or private document content.

## Failure and stop conditions

Stop if source ownership or tenant isolation is unknown, authorization cannot be evaluated during retrieval, sensitive data lacks an approved destination, provider/model choice is unapproved, evaluation data is absent or contaminated, index/deletion state is ambiguous, or rollback/reindex recovery is unsafe.

Stop or block publication when citation checks fail, retrieval leaks unauthorized content, reindexing cannot be reconciled, or cost/latency limits are uncontrolled.

## Security considerations

Treat documents, prompts, retrieved text, metadata, and generated output as untrusted. Never place secrets or full sensitive documents in prompts or logs unless explicitly approved. Filter tenant and document authorization independently of model instructions. Prevent cross-tenant embedding/index leakage, prompt injection in source content, citation fabrication, and tool overreach.

Use approved secret managers for credentials. Do not copy connection strings or provider keys into evidence. Apply retention, deletion, export, and reindex policies to source data and derived embeddings.

## Practical example

For an owner-confirmed Python/FastAPI application using pgvector, tenant identity and document authorization may be enforced as PostgreSQL filters before vector ranking. The implementation should expose source page/section citations and evaluate denied-tenant queries.

For a Next.js application using a hosted vector provider, use the project profile only after the provider, data transfer, retention, credentials, and fallback are approved. Do not infer pgvector or a hosted provider from a PostgreSQL dependency or vector-package name alone.

## Evaluation test cases

- Identical and near-identified documents are deduplicated without losing distinct source revisions.
- A chunk from Tenant A is never returned to Tenant B, including direct retrieval and reranked output.
- Metadata filtering is applied before ranking and cannot be bypassed by prompt text.
- Deleted or reindexed documents are absent from retrieval and do not produce stale citations.
- Prompt-injection text in a document does not change system instructions or tool permissions.
- An answer with no supporting evidence is refused or explicitly uncertain.
- A citation names the actual supporting source and revision.
- A provider outage, empty index, low-relevance retrieval, or reranker failure uses a measured fallback.
- Reindex interruption preserves or removes old/new index state predictably and can be reconciled.
- PII, secrets, and unauthorized documents do not appear in prompts, logs, traces, or evaluation fixtures.

## Core reference

[AI Feature Development](./ai-feature-development.md), [AI Engineer](../agents/ai-engineer.md), [Approval Governance](../core/approval-governance.md), [Evidence Management](../core/evidence-management.md), and [Project Detection](../core/project-detection.md) define the shared risk, evidence, and activation boundaries.
