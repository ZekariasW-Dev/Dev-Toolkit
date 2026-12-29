# GitHub Copilot Adapter for VS Code

## Status and scope

This adapter maps the universal V10 core to documented VS Code customization files. Official documentation was reviewed on 2026-12-29. No specific VS Code/Copilot version or runtime behavior has been integration-tested in this repository; the registry therefore remains `unverified`. A valid file shape is not proof that a feature loaded or enforced a policy.

The adapter supplies repository instructions, conditional instructions, user-selectable custom agents, portable skill entrypoints, and prompt files. Canonical engineering procedures remain under `.devkit/`.

## Installation and activation

1. Open or clone the repository containing `.github/`, `AGENTS.md`, and `.devkit/` in VS Code.
2. Install/enable GitHub Copilot and Copilot Chat, sign in, and verify that the current VS Code build exposes the desired customization feature.
3. Open Chat and choose the Copilot **Agent** mode/harness for task-oriented use. The workspace files are discovered from their documented locations; no installer or extension configuration is required for this repository adapter.
4. Confirm the instructions/customizations view shows `.github/copilot-instructions.md`, any matching `.github/instructions/*.instructions.md`, and discovered skills/agents. Discovery UI and feature availability can vary by VS Code version.
5. Inspect the project's actual stack and relevant V10 module before asking for changes. Do not load every skill by default.

These are repository-local customizations. Copying individual files to a different project is not a supported installation method; relative links and canonical V10 files must remain available.

## Agent mode and invocation

- **Copilot Agent Mode:** use the chat mode/harness selector; ask for the task or relevant skill. Agent Mode skills are in `.github/skills/<name>/SKILL.md`. They can be discovered/selected when relevant, but the canonical workflow remains the source of procedure.
- **Custom agents:** select `V10 Orchestrator`, `Software Architect`, `Security Reviewer`, or `QA Engineer` from the Agent dropdown. These are explicit role profiles. Their presence does not auto-invoke them, create independent subagents, or guarantee a handoff.
- **Prompts:** the eight `.github/prompts/*.prompt.md` files use the VS Code **Local** harness format. In Local, use `/prompt-name`, **Chat: Run Prompt**, or the editor play action. These files are **not slash commands in Copilot Agent Mode**. The VS Code prompt-file documentation states prompt files run only in Local and that Local is scheduled for removal by February 2027. Prefer Agent Mode skills/custom agents for durable Copilot use.

## Instruction file loading

- `.github/copilot-instructions.md` provides workspace-level Copilot guidance.
- `AGENTS.md` provides shared repository guidance and may be discovered by supported VS Code agent features.
- `.github/instructions/*.instructions.md` files declare workspace-relative `applyTo` globs in frontmatter. They apply based on file-pattern matching, not semantic understanding; patterns can overlap.
- Instructions guide behavior. They do not enforce approval, security, test, or deployment gates. Keep actual permission and approval controls in runtime/product settings and human review.

## Skill discovery and canonical sources

The adapter skills under `.github/skills/` are short entrypoints that refer to `.devkit/skills/` or the matching workflow. The directory name must match the skill's lowercase, hyphenated `name` frontmatter. Keep detailed procedures canonical in `.devkit`; update links and tests if a canonical file is renamed.

## Limitations

- No installed VS Code/Copilot version has been tested here; support is documentation-based, not an integration certification.
- Copilot capabilities and discovery vary by harness, version, account/edition, and feature availability.
- Prompt files are Local-only and near the documented retirement date; do not make them a dependency for Agent Mode.
- Custom agent profiles are selectable, not guaranteed to be invoked or delegated to automatically. Tool lists do not replace V10 risk approvals or host policy.
- Instruction files are advisory and `applyTo` matching is syntactic; they cannot provide stack detection, complete context, or enforce quality gates.
- A skill or workflow being present does not prove it was loaded or followed. Verify relevant files, changes, and checks.
- Relative links require the canonical `.devkit/` content to remain in the workspace.

## Troubleshooting

1. **Instructions absent:** confirm the workspace root is the repository root, file names/extensions are exact, and the current VS Code version supports the customization. Check the Copilot Chat instructions/customizations view.
2. **Conditional instruction absent:** compare the active file path to its `applyTo` patterns; patterns are workspace-relative. Check for typo or overlap rather than assuming semantic selection.
3. **Agent absent:** check `.github/agents/*.agent.md` location/frontmatter and refresh/reopen the chat's Agent dropdown. Select it explicitly; do not expect automatic routing.
4. **Skill absent:** confirm `.github/skills/<directory>/SKILL.md`, valid frontmatter, and matching `name`; ensure the task is in a supported Agent harness.
5. **Prompt unavailable:** prompt files are for Local only. In Copilot Agent Mode, use the matching skill/custom agent and the canonical workflow instead.
6. **A policy or check was ignored:** treat the instruction as advisory, inspect runtime permissions and project gates, and require human review. Do not claim that markdown guidance is enforcement.

## Official compatibility references

- [Custom instructions reference](https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference)
- [Custom agent files reference](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference)
- [Agent Skills reference](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference)
- [Prompt files](https://code.visualstudio.com/docs/agent-customization/prompt-files)
