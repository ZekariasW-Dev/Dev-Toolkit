# Dev Toolkit V10 validation

The Phase 7 validator checks repository structure, YAML syntax and strict configuration schemas, module and workflow contracts, GitHub Copilot file conventions, local Markdown references, version consistency, secret-like values, installer source-safety indicators, stack fixtures, and CI policy. It rejects malformed configuration rather than assuming defaults.

## Run locally

```text
python -m pip install --requirement requirements-test.txt
npm ci
python scripts/validate.py --run-tests --audit
```

The validator writes `phase-7.json` and `phase-7-summary.md` under `docs/validation/` by default. `--output-dir` must resolve inside the repository and cannot traverse symbolic links; report files are replaced atomically. Test output and audit response bodies are not copied into reports; secret-like matches include only a rule name and line number.

`--require-dynamic-checks` makes the command fail if a requested test or dependency audit is not a clean pass. The npm audit needs access to npm's advisory service. If that service is unavailable, the report records `NOT TESTED`; it is not treated as a security pass.

## Finding contract

Every report finding has an ID, severity, evidence, affected file, recommended action, and one of these statuses: `PASS`, `FAIL`, `WARNING`, or `NOT TESTED`. Static checks cannot establish runtime Copilot behavior or substitute for human review of policy conflicts. Public release readiness remains `NOT_READY` until open compatibility evidence is addressed.

The GitHub Actions validation workflow runs installer tests on Ubuntu, Windows, and macOS runners, Python contract tests, static validation, and an npm production dependency audit. Its release-readiness job depends on successful installer, quality, and security jobs and is an assessment only; it has no publishing or deployment permissions. A workflow file is not evidence that a hosted run succeeded.

The six stack fixtures contain representative metadata and validate detection plus installation of the currently supported Copilot adapter. They do not prove that the sample applications build. Local validation does not certify macOS/Linux behavior or Copilot runtime discovery; those areas remain `NOT TESTED` until their corresponding evidence exists. The current report and roadmap record the local results and blocked npm advisory request.
