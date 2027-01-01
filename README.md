# Dev Toolkit V10

Dev Toolkit V10 is a reusable, agent-independent engineering operating system for software projects. It combines core lifecycle policy, specialist roles, reusable skills, engineering workflows, an adapter projection for GitHub Copilot, and a local TypeScript/Node.js installer.

It is designed to solve inconsistent repository inspection, duplicated engineering instructions, unsafe high-risk actions, stack-specific assumptions, weak evidence, and unstructured implementation/release processes.

## Architecture

The universal core lives under `.devkit/core/` and `.devkit/config/`. It is not coupled to GitHub Copilot or to a single programming stack. AI-agent adapters live outside the core; the GitHub Copilot adapter is the only implemented adapter.

Core capabilities include:

- Evidence-based project detection and context management
- Task decomposition and integration ownership
- Human approval and secret protection
- Specialist logical roles and reusable skills
- Lifecycle workflows for discovery, delivery, review, release, operations, and maintenance
- Optional AI capability detection and canonical RAG, agent/MCP, evaluation, and model-adaptation procedures
- Conflict-safe installer management
- Static validation and machine-readable/human-readable reports

## Support classification

| Area | Classification | Evidence |
|---|---|---|
| Universal core and workflows | Implemented | Repository content and contract tests |
| GitHub Copilot file adapter | Implemented, runtime unverified | Static format/reference checks; no VS Code runtime integration result |
| Node.js 20+ installer | Implemented and locally tested on Windows | 19 local installer tests |
| macOS/Linux installer | Implemented, not locally certified | Cross-OS CI is defined but no hosted run evidence is available |
| Stack detection | Implemented with synthetic fixtures | Detection tests for six representative metadata layouts |
| Claude, Kiro, Codex, Cursor, Windsurf, Roo, Cline, OpenCode | Planned | No implemented adapter |
| Framework/application build certification | Not established | Synthetic fixtures do not build applications |

Supported and tested stack detection means repository metadata was recognized and the Copilot adapter could be installed in disposable fixtures. It does not mean the framework application was built or production-compatible.

## Local installation

Prerequisites:

- Node.js 20 or newer
- npm
- A project directory that may be modified

Build from this checkout:

```text
npm ci
npm run build
node dist/cli/index.js install --target <project-directory> --adapter github-copilot --dry-run
```

Remove `--dry-run` after reviewing conflicts. For mutating JSON mode, use `--yes`.

This package is private and local-only. No global npm installation, registry publication, or `npx` availability is claimed. See [the quick start](QUICK-START.md) and [installation guide](docs/release/INSTALLATION-GUIDE.md).

## Initialize a new project

Use the canonical [new-project workflow](.devkit/workflows/new-project.md). Discovery, requirements, specification, architecture, domain/database/API/UI decisions, threat modeling, implementation, testing, security/performance review, and release planning must remain evidence-based. Only generate relevant artifacts.

## Work with an existing project

Use [existing-project workflow](.devkit/workflows/existing-project.md). Inspect repository state and actual conventions before implementation; detect the stack rather than forcing a technology.

## Run workflows

Select the relevant workflow under `.devkit/workflows/` and the referenced specialist roles and skills. In Copilot Agent Mode, use workspace instructions or a matching adapter skill. Custom agent selection is explicit and does not guarantee automatic delegation. Prompt files under `.github/prompts/` belong to VS Code Local mode and are not Agent Mode slash commands.

## Test and validate

```text
npm test
python -m pip install --requirement requirements-test.txt
python -m unittest discover -s tests -v
python scripts/validate.py --run-tests --audit
```

The static validator does not establish npm audit, Copilot runtime, or cross-platform certification unless the corresponding evidence is available.

## Security and approval

Repository writes remain reviewable and reversible. Production deployment, destructive operations, broad data changes, and high-risk external actions require explicit human approval. The installer never executes target-project scripts, refuses unsafe paths, preserves unowned files, records backups, and uses a digest-checked recovery journal.

## Limits

- No remote adapter, registry, telemetry, or installer self-update
- No automatic production publication/deployment
- No Copilot runtime certification
- No cross-OS release certification until hosted matrix evidence exists
- No npm package availability claim
- No license chosen until the owner decides

See [compatibility matrix](docs/release/COMPATIBILITY-MATRIX.md), [troubleshooting](docs/release/TROUBLESHOOTING.md), [security policy](SECURITY.md), and [contributing](CONTRIBUTING.md).
