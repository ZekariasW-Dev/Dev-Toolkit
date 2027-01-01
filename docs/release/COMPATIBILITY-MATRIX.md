# Compatibility Matrix

## Agent adapters

| Adapter | Status | Evidence | Limitations |
|---|---|---|---|
| GitHub Copilot for VS Code | Implemented, runtime unverified | Static files/frontmatter/reference tests; local fixture installation | No VS Code/Copilot runtime integration evidence |
| Claude Code | Planned | None | No adapter implementation |
| Kiro | Planned | None | No adapter implementation |
| Codex | Planned | None | No adapter implementation |
| Cursor | Planned | None | No adapter implementation |
| Windsurf | Planned | None | No adapter implementation |
| Roo Code | Planned | None | No adapter implementation |
| Cline | Planned | None | No adapter implementation |
| OpenCode | Planned | None | No adapter implementation |

## Installer runtime

| Platform | Status | Evidence |
|---|---|---|
| Windows | Locally tested | 19 installer tests passed on Windows during local Phase 7 validation |
| macOS | Implemented, hosted evidence unavailable | Cross-OS GitHub Actions matrix is defined but no hosted run evidence exists |
| Linux | Implemented, hosted evidence unavailable | Cross-OS GitHub Actions matrix is defined but no hosted run evidence exists |

Cross-platform path APIs are used, but cross-platform certification requires successful hosted matrix runs and release evidence.

## Stack detection fixtures

| Stack fixture | Status | Evidence |
|---|---|---|
| Next.js + NestJS + PostgreSQL | Implemented fixture, no application build | Synthetic metadata detection test |
| React + Node.js + MongoDB | Implemented fixture, no application build | Synthetic metadata detection test |
| Django + PostgreSQL | Implemented fixture, no application build | Synthetic metadata detection test |
| Spring Boot | Implemented fixture, no application build | Synthetic metadata detection test |
| ASP.NET | Implemented fixture, no application build | Synthetic metadata detection test |
| Laravel | Implemented fixture, no application build | Synthetic metadata detection test |

Detection recognition is not a framework compatibility certification.

## Package

| Capability | Status |
|---|---|
| Local source build | Implemented and tested |
| npm tarball creation | Implemented locally; no registry availability check |
| npm global install | Not documented as supported |
| `npx` invocation | Not implemented or verified |
| Registry publication | Not started; requires package/license approval |
