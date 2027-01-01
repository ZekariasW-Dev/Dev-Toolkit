# Contributing

## Scope

Contributions must preserve the agent-independent and stack-independent core. Adapter-specific behavior belongs in `.github/` or future adapter directories, not the universal core.

## Before editing

1. Read `AGENTS.md`.
2. Inspect repository status and avoid overwriting unrelated edits.
3. Read the relevant `.devkit/core/` contracts.
4. Use the applicable workflow and skill from `.devkit/workflows/` and `.devkit/skills/`.
5. Record assumptions separately from observed facts.

## Pull requests

- Keep changes small and focused.
- Update directly related documentation.
- Add or adjust focused tests.
- Preserve existing behavior unless the change is explicitly documented.
- Do not add secrets or external network dependencies for local operations.
- Do not claim runtime or platform support without evidence.
- Do not weaken a test or required gate to achieve a green result.

## Validation

```text
npm ci
npm test
python -m pip install --requirement requirements-test.txt
python -m unittest discover -s tests -v
python scripts/validate.py --run-tests
```

CI may provide additional evidence. A local pass does not certify macOS/Linux behavior or GitHub Copilot runtime integration.

## Approval

Obtain explicit human approval for destructive work, external publication, production deployment, broad database changes, secret handling, and privilege changes. The repository cannot grant those approvals by itself.

## Documentation

Use repository-relative links and concise factual language. Any unsupported or untested area must be labeled as `Implemented but not tested`, `Not tested`, or `Planned`.
