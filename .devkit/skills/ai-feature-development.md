# AI Feature Development

## Purpose

Build an AI-assisted feature only when it solves a validated need and can be evaluated, bounded, and operated safely.

## Trigger conditions

Use for model inference, generation, classification, retrieval, agents, or AI-backed automation.

## Required context

User need, data classification, approved provider/model, risk class, quality/latency/cost targets, and human oversight.

## Inputs and outputs

Input: task/data constraints. Output: data-flow design, bounded implementation, evaluation results, fallback, and monitoring plan.

## Execution procedure

1. Compare deterministic alternatives and justify AI from evidence.
2. Map input provenance, prompt/context, output consumers, and trust boundaries.
3. Constrain output and authority; implement timeout, fallback, and human review as needed.
4. Evaluate representative, adversarial, privacy, latency, and cost cases.

## Relevant tools and commands

Use only approved model endpoints, evaluation tools, and project commands. No provider, model, or external service is assumed.

## Validation and acceptance criteria

Measured quality meets owner-approved thresholds; uncertainty and failure are visible; data, cost, and latency are bounded.

## Failure and stop conditions

Stop for unapproved data transfer, harmful or consequential output without oversight, absent evaluation set, or uncontrolled spend.

## Security considerations

Treat prompts and retrieved content as untrusted; prevent secret leakage and tool overreach; minimize retention and access.

## Practical example

A summarization feature may label output as generated and link source material; it must not convert uncertain text into a verified business decision.

## Evaluation test cases

- Prompt injection in source content cannot broaden tool authority.
- Missing model service returns safe, truthful fallback.
- Sensitive input is excluded from unapproved logs/evaluation.

## Core reference

[Operating principles](../core/operating-principles.md) define evidence classes and uncertainty reporting.
