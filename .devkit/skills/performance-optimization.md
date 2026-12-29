# Performance Optimization

## Purpose

Improve a defined performance metric through comparable measurement while preserving correctness and operational safety.

## Trigger conditions

Use for a measured latency, throughput, memory, CPU, startup, or cost problem.

## Required context

Target metric/SLO, representative workload, baseline, environment, data shape, and load-test authorization.

## Inputs and outputs

Input: metric and workload. Output: baseline, profile, targeted change, comparative measurements, and tradeoffs.

## Execution procedure

1. Confirm measurement method and workload representativeness.
2. Profile to locate bottleneck; avoid premature tuning.
3. Apply the smallest reversible optimization.
4. Compare repeated measurements and run correctness/regression tests.

## Relevant tools and commands

Use profilers/benchmarks already approved for the runtime. Load generation is restricted to disposable or explicitly authorized targets.

## Validation and acceptance criteria

Improvement meets an owner-approved threshold with comparable measurements; variance and workload limits are reported.

## Failure and stop conditions

Stop on absent baseline/target, production load risk, material spend, or optimization that weakens correctness/security.

## Security considerations

Use sanitized data and protect profiles/traces that may contain sensitive payloads.

## Practical example

Compare query plans for a measured PostgreSQL endpoint using synthetic representative data; do not infer an index benefit without measuring the workload.

## Evaluation test cases

- Before/after workloads and environments are comparable.
- A claimed gain includes variance and correctness result.
- Load test never targets production without explicit approval.

## Core reference

[Approval governance](../core/approval-governance.md) defines production and material resource-impact approvals.
