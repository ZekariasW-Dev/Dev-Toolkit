---
name: analyze-project
description: Analyze an existing repository before implementation and report its stack, conventions, risks, and gaps.
argument-hint: '[analysis scope]'
agent: agent
---

**Local harness only.** In Copilot Agent Mode, use the Project Discovery skill entrypoint and follow the existing-project workflow.

Read `AGENTS.md`, `.devkit/workflows/existing-project.md`, `.devkit/core/project-detection.md`, and `.devkit/skills/project-discovery.md`. Inspect repository state and relevant project files before drawing conclusions. Detect actual technologies and architecture, identify conventions, risks, missing documentation, and confirmed validation commands. Produce an analysis report before implementation; do not make code changes. Label assumptions and unavailable evidence explicitly.
