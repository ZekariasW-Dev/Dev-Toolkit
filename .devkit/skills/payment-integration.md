# Payment Integration

## Purpose

Integrate payment state safely through an explicitly approved provider and auditable transaction lifecycle.

## Trigger conditions

Use when collecting, authorizing, capturing, refunding, reconciling, or receiving payment events.

## Required context

Business flow, approved provider/region, currency/tax policy owner, data scope, idempotency, and reconciliation owner.

## Inputs and outputs

Input: approved payment requirements and provider contract. Output: integration design, state model, tests, reconciliation and operations notes.

## Execution procedure

1. Confirm provider, environment, compliance owner, and redirect/webhook trust model.
2. Define idempotent states and handling for duplicate, delayed, reversed, and disputed events.
3. Use provider-hosted/tokenized mechanisms; keep sensitive payment data out of application scope where possible.
4. Test sandbox flows, signature validation, reconciliation, and failure recovery.

## Relevant tools and commands

Use only provider SDKs/CLI and sandbox commands already approved and present; do not invent provider endpoints or use live credentials in tests.

## Validation and acceptance criteria

State transitions are idempotent; webhook authenticity is verified; errors/reconciliation are observable; test mode is demonstrated.

## Failure and stop conditions

Stop on unapproved provider, live-mode credentials, uncertain compliance scope, reconciliation gap, or duplicate charge risk.

## Security considerations

Never store/log card secrets or payment credentials; use approved secret management and least-privilege keys; separate test and live modes.

## Practical example

A duplicate signed webhook for an existing payment event should not create a second capture; persist provider event identity and test idempotency.

## Evaluation test cases

- Replayed event does not duplicate financial side effect.
- Invalid webhook signature is rejected.
- Test workflow cannot accidentally use live credentials.

## Core reference

[Approval governance](../core/approval-governance.md) defines external-service and production approval requirements.
