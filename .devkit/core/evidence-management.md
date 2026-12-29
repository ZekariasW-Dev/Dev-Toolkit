# Evidence Management

## Purpose

Evidence management requires honest, traceable results for tests, builds, security findings, and deployment verification.

## Evidence record

```yaml
evidence:
  id: "evidence.unique.id"
  gate_id: "quality-gate.id"
  kind: test
  result: pass
  source: "command or report"
  exit_code: 0
  timestamp: "YYYY-MM-DDTHH:MM:SSZ"
  artifact: "optional repository-relative path"
  summary: "Factual concise result"
  limitations: []
```

Allowed kinds:

- `test`
- `build`
- `lint`
- `security`
- `migration`
- `deployment`
- `review`
- `manual_verification`

Allowed results:

- `pass`
- `fail`
- `blocked`
- `skipped`
- `waived`

Do not add any status that implies success for an unexecuted check.

## Test evidence

Record:

- command or runner;
- scope and repository state;
- pass/fail/blocked result;
- exit code or runner summary;
- test count or coverage measure only when reported by the tool;
- failures and relevant known limitations;
- artifact location if one is retained.

Do not infer a test pass from a build pass or successful compilation.

## Build evidence

Record build command, target, exit result, and resulting artifact identity where available. Report reproducibility and environment limitations; do not claim a production build if only a development build ran.

## Security findings

Every finding requires:

- rule/check or source;
- affected scope;
- severity;
- evidence;
- owner/action;
- result state;
- remediation or accepted-risk reference.

Secret values must be excluded from evidence. References to a secret name or location are sufficient.

## Deployment verification

Deployment evidence must identify:

- target;
- release or change identifier;
- deployment result;
- post-deployment checks;
- smoke-test or health evidence;
- rollback trigger and state;
- approver when required.

Do not mark deployment successful until verification is complete or explicitly mark partial/degraded state.

## Honest reporting

- State failed, blocked, unavailable, and untested checks separately.
- Include commands only where their meaning and scope are clear.
- Distinguish command success from acceptance of an outcome.
- Preserve timestamps and source provenance.
- Do not rewrite or discard failed evidence to keep a summary green.
- Report unknown test coverage rather than presenting absence of findings as absence of risk.

## Evidence storage

Evidence artifacts must be repository-relative, portable, and free of secrets. Large or environment-specific evidence may be external, but the evidence record must remain in project memory or a linked evidence index.

Never place credentials, tokens, private keys, connection strings, or secret-bearing environment output in evidence.

## Validation rules

1. A gate result `pass` requires matching evidence and a zero/approved exit criterion.
2. `fail` requires the failed check and its factual summary.
3. `blocked` requires missing input/tool/permission/dependency details.
4. `skipped` requires explicit scope or unsupported capability and must not satisfy a required gate.
5. `waived` requires approval governance fields and is in force only before its expiry.
6. Evidence timestamps use ISO 8601 UTC when a timestamp is generated.
