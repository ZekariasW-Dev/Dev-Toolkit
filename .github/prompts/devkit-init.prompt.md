---
name: devkit-init
description: Establish evidence-based project context and identify the relevant V10 modules without changing project files.
argument-hint: '[project scope or question]'
agent: agent
---

**Local harness only.** This prompt file is not invokable as a slash command in the Copilot Agent harness. In Agent Mode, use the Project Discovery skill entrypoint or select the V10 Orchestrator.

Inspect the workspace and read `AGENTS.md`, `.devkit/core/project-detection.md`, and the canonical `.devkit/skills/project-discovery.md`. Establish the observed stack, architecture, conventions, and confirmed validation commands. Do not initialize, install, or modify project files. Report facts, evidence, unknowns, and only the relevant next V10 modules. If a scope was supplied, limit discovery to it.
