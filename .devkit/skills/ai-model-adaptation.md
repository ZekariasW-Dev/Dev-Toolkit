# AI Model Adaptation

## Purpose

Adapt, train, distill, or fine-tune an approved model only when data, task evidence, evaluation, privacy, cost, provenance, and rollback criteria justify it.

## Trigger conditions

Use for fine-tuning, LoRA/adapters, distillation, embedding/reranker adaptation, model compression, domain adaptation, or managed model training.

## Required context

Base model and license; task and data owners; dataset provenance and consent; data classification; split and contamination checks; hardware/compute budget; training and evaluation thresholds; hosting/publishing destination; approval and rollback owner.

## Inputs and outputs

Input: approved dataset, model choice, training objective, validation plan, and infrastructure constraints.

Output: adaptation plan, reproducible training configuration, baseline and candidate evaluation, data/model card, cost evidence, publishing decision, monitoring plan, and rollback procedure.

## Execution procedure

1. Determine whether prompting, retrieval, rules, small domain models, or adaptation is the smallest valid solution.
2. Verify base-model and dataset licenses, provenance, consent, transfer restrictions, retention, and tenant scope.
3. Remove secrets, PII, unauthorized data, duplicates, and train/evaluation leakage. Keep holdout data isolated.
4. Record base model, revision, training data revision, hyperparameters, random seeds, dependencies, hardware, and environment.
5. Establish baseline metrics and minimum approval thresholds before tuning.
6. Start with a reproducible smoke/low-cost run. Stop if leakage, instability, cost, or security risk appears.
7. Evaluate domain, adversarial, multilingual/multimodal, prompt-injection, privacy, safety, latency, and cost behavior.
8. Compare candidate and baseline using equivalent fixed evaluation sets and confidence or uncertainty reporting.
9. Decide whether to publish, private-host, archive, or delete model artifacts. Public Hub or registry publication requires explicit approval.
10. Define model rollback, routing, cache, provenance, incident, and deprecation behavior before activation.

## Relevant tools and commands

Use only project-approved training frameworks, job runners, datasets, registries, storage, and observability services. Provider examples include Hugging Face sentence-transformers, HF Jobs, Trackio, or local GPU runtimes; none is a default.

Do not submit public Hub pushes, paid jobs, credential-bearing jobs, or external dataset transfers without scoped approval.

## Validation and acceptance criteria

- Candidate improves or matches baseline on approved metrics.
- Holdout and tenant/privacy checks pass.
- No PII, secrets, duplicates, or contamination are evidenced in training or evaluation.
- Model licenses, data provenance, and publishing destination are approved.
- Cost and latency remain within budget.
- Reproducible configuration and artifact provenance are retained.
- Rollback and fallback route are tested.

## Failure and stop conditions

Stop for unknown data provenance or consent, sensitive data transfer without approval, private data in public output, model-license conflict, contaminated evaluation, uncontrolled compute cost, model regression, or unavailable rollback.

Do not represent a stronger benchmark as a safety, privacy, or production-readiness pass.

## Security considerations

Protect datasets and model artifacts with least privilege and approved secret/credential handling. Do not log raw samples, tokens, credentials, or private prompts.

Assess model/data poisoning, backdoors, memorization, extraction, malicious weights/code, unsafe generation, and publication/registry supply-chain risk.

## Practical example

For a sentence-embedding adaptation, start with an approved dataset and a fixed holdout, train a small dense or reranker candidate, measure retrieval and cost, and compare against the original model. Publish only as a private artifact unless the owner approves public distribution.

For LoRA or distillation, retain the base model provenance and adapter separately so rollback and license review remain possible.

## Evaluation test cases

- Holdout documents do not appear in training or duplicated sets.
- Candidate model does not reveal secrets or PII in extraction probes.
- Candidate is not worse than baseline on approved regressions.
- Public registry push is blocked without explicit approval.
- Training credential appears only in the approved secret mechanism.
- Cost/latency regression is reported and fails the model gate.
- Rollback selects the previous model and records the activation evidence.

## Core reference

[AI Evaluation](./ai-evaluation.md), [AI Feature Development](./ai-feature-development.md), [Security Threat Modeling](./security-threat-modeling.md), [Production Readiness](./production-readiness.md), [Approval Governance](../core/approval-governance.md), and [Evidence Management](../core/evidence-management.md).
