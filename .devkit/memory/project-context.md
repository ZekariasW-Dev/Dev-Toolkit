# Project Context

## Status

Status: `draft`

This repository is the Dev Toolkit V10 master repository. It contains a TypeScript/Node.js installer package and a Python contract-test suite. The toolkit content installed into consumer repositories remains agent- and stack-agnostic.

## Verified repository facts

| Finding | Evidence | Evidence class | Confirmed |
|---|---|---|---|
| Installer is TypeScript on Node.js 20+ | `package.json`, `tsconfig.json` | observed | true |
| Installer package manager is npm | `package-lock.json`, package scripts | observed | true |
| Installer test runner is Node's built-in test runner | `scripts/run-tests.mjs`, `tests/installer/` | observed | true |
| Toolkit contract tests use Python `unittest` | `requirements-test.txt`, `tests/` | observed | true |
| Phase 1 architecture documents exist | `docs/MASTER-ARCHITECTURE.md`, `docs/IMPLEMENTATION-ROADMAP.md`, `docs/ADAPTER-COMPATIBILITY.md`, `docs/INSTALLER-DESIGN.md` | observed | true |
| V1–V10 source material is unavailable | Repository inspection and Phase 1 record | reported | true |
| No consumer-project stack, database, or deployment target is prescribed | `.devkit/core/project-detection.md`, installer stack detector | observed | true |

## Active context

- Universal core implementation was completed in Phase 2; specialist roles and skills were completed in Phase 3; lifecycle workflows were completed in Phase 4.
- Adapter-specific instructions must remain outside the universal core.
- The Phase 6 installer CLI implements local-source install/update/doctor/uninstall with GitHub Copilot as its only current adapter.
- Legacy concept preservation is not considered complete until source material or a reviewed disposition is available.
- Specialist roles are logical assignments; no independent subagent support is assumed.
- There are 19 registered specialist roles, 23 registered skills, and 13 registered workflows.
- Phases 1–6 have implementation evidence; public release and macOS/Linux runtime certification are not established.

## Commands

Confirmed repository checks are `npm run build`, `npm test`, and `python -m unittest discover -s tests -v`. The package does not declare a lint or deployment command.

## Missing context

- macOS/Linux installer runtime validation and supported OS versions.
- Package release/signing policy, license, and named maintainers.
- Legacy V1–V10 source material or provenance records.
- Runtime-tested Copilot version compatibility.

## Context rules

- Update this file only with a source and evidence class.
- Supersede, rather than silently delete, confirmed facts that change.
- Do not record secrets or environment variable values.
