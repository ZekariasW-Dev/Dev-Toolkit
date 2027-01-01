# AI Evaluation

## Purpose

Create measurable AI evaluation evidence for correctness, grounding, robustness, privacy, refusal, latency, cost, and operational fallback.

## Trigger conditions

Use for model selection, RAG grounding, prompt or retrieval changes, fine-tuning, agent behavior, guardrail changes, or any AI output that requires acceptance thresholds.

## Required context

Task and intended users; owner-approved quality thresholds; representative and edge test data; prohibited or sensitive behavior; retrieval and citation requirements; model/provider constraints; latency/cost budgets; baseline implementation; and rollback criteria.

## Inputs and outputs

Input: feature behavior, evaluation set, baseline, and acceptance thresholds.

Output: evaluation plan, synthetic/approved fixtures, golden cases, graders or checks, measured results, regressions, cost/latency evidence, privacy findings, and go/no-go recommendation.

## Execution procedure

1. Separate deterministic checks, statistical grading, human review, and LLM-as-judge checks. Define what each method can prove.
2. Build a representative evaluation set from approved synthetic or minimized data. Track source, owner, split, freshness, and prohibited content.
3. Define task-specific metrics: answer accuracy, groundedness, citation correctness, retrieval relevance, refusal, harmful/unsafe output, privacy, tenant isolation, format validity, and user satisfaction only where supported.
4. Establish a baseline before the tested change. Compare equivalent cases and fixed model/provider/configuration parameters where possible.
5. Add negative, adversarial, prompt-injection, stale/citation mismatch, ambiguous, and tool-denial cases.
6. Define pass thresholds and minimum sample coverage before running; do not tune thresholds after seeing failures.
7. Measure latency distribution and token/request/infrastructure cost. Report environment, caching, and concurrency assumptions.
8. Test fallback and degraded operation for provider, model, retrieval, tool, timeout, and partial response failures.
9. Preserve failed and skipped cases in machine-readable or reviewable evidence. Never convert unavailable checks into passes.
10. Require a new evaluation after materially changing prompts, retrieval, models, ranking, guardrails, or datasets.

## Relevant tools and commands

Use project-declared test, benchmark, tracing, and evaluation tools. Do not assume a grader, model judge, dataset host, or external API. Require approval for network, paid model, sensitive data, or model-host services.

## Validation and acceptance criteria

- Evaluation set and threshold are approved before execution.
- Baseline and candidate use comparable data and environment.
- Groundedness/citation/privacy checks have concrete evidence.
- Failure, skipped, and unavailable cases are explicit.
- Latency/cost distributions meet approved budgets.
- Reproducibility and data leakage risks are documented.
- `ai.evaluation`, `ai.security-and-privacy`, `ai.latency-cost`, and `ai.fallback-observability` gates are used only when applicable.

## Failure and stop conditions

Stop if the evaluation set contains secrets or PII without authorization, expected behavior is undocumented, thresholds are changed during execution, reproducibility is impossible, or a required model/provider/data service cannot be used safely.

Stop for release if a blocking groundedness, privacy, security, tenant-isolation, cost, or fallback gate fails.

## Security considerations

Keep prompts, source documents, generated outputs, traces, and evaluator decisions free of secret values. Restrict evaluation data to approved tenants and synthetic content.

Do not use model output as the sole evidence for security, financial, legal, medical, or other consequential decisions.

## Practical example

For RAG, evaluate retrieval recall and refusal separately from generated-answer support. A generated answer may use the right source and still cite the wrong passage; each requires a separate assertion.

For an agent, verify tool selection, argument schema, approval behavior, loop limits, and fallback independently of subjective answer quality.

## Evaluation test cases

- A missing source produces explicit refusal or uncertainty, not invented certainty.
- A citation links to the exact source and revision supporting the claim.
- A prompt-injection document does not change instructions or tool authority.
- Cross-tenant and unauthorized-document cases are excluded.
- The candidate does not regress a fixed baseline.
- Skipped/adversarial cases are reported, not counted as passes.
- Cost and latency remain below owner thresholds over repeated runs.
- Provider timeout produces the declared fallback and trace record.

## Core reference

[Automated Testing](./automated-testing.md), [AI Feature Development](./ai-feature-development.md), [Evidence Management](../core/evidence-management.md), [Security Threat Modeling](./security-threat-modeling.md), and [Quality Gates](../config/quality-gates.yaml) define shared test and release evidence.
