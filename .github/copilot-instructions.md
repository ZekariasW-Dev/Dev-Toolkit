# Dev Toolkit V10 for GitHub Copilot in VS Code

Dev Toolkit V10 is this repository's canonical engineering operating system. These instructions are a lightweight adapter entrypoint, not a duplicate of the core and not an execution/security boundary.

## Load only relevant context

1. Read the root [`AGENTS.md`](../AGENTS.md) and inspect repository status before editing.
2. Detect the actual project stack, architecture, conventions, and declared commands from evidence; do not assume a framework or run an inferred command.
3. Read the relevant `.devkit/core/` policy, then select the single applicable workflow from `.devkit/workflows/README.md`.
4. Open only skills relevant to the task from `.devkit/skills/README.md`; follow their canonical V10 files. Do not load the full skill catalog by default.
5. Select a custom agent from the Agent dropdown only when its role fits. Custom agent files are user-selectable profiles; do not assume automatic delegation or subagents.

## Execution and evidence

Use the workflow's prerequisites, approvals, stop conditions, and gates. Make scoped changes, preserve other owners' edits, run relevant project-declared checks, and report exact evidence and failures. Missing commands or unsupported features are blockers to report, not facts to guess.

## Approval and security

Follow `.devkit/core/approval-governance.md` and `.devkit/config/permissions.yaml`. Never expose secrets. Destructive or high-risk actions, production migrations, publishing, and production deployment require the appropriate explicit human approval. Instructions and custom-agent tool lists guide/configure behavior but do not replace runtime safeguards or human approval.

## VS Code customizations

- Conditional files in `.github/instructions/` are selected by their `applyTo` patterns. Patterns are workspace-relative; matching is not semantic.
- Skills in `.github/skills/` are portable entrypoints that refer to canonical `.devkit/skills/` content.
- Custom agent profiles in `.github/agents/` are selected explicitly in the Agent dropdown. Their existence does not imply they are invoked automatically.
- `.github/prompts/*.prompt.md` files use the VS Code **Local** harness only. They are not slash commands in the Copilot harness; use Agent Mode skills/custom agents there. See [adapter usage and limitations](../docs/adapters/GITHUB-COPILOT.md).
