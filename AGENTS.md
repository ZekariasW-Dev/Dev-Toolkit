# Shared Engineering Instructions

Dev Toolkit V10 is the canonical engineering system for this repository. Before work, inspect repository state and read the relevant project instructions, `.devkit/core/` policies, and applicable workflow/skill. Do not load every module for every task.

- Detect the actual stack, architecture, commands, and conventions from repository evidence. Never introduce a technology because it appears in an example.
- Separate observed facts, inferences, assumptions, and user-reported claims. State uncertainty.
- Make the smallest scoped change; preserve unrelated worktree edits and existing behavior.
- Plan dependencies and file ownership. Use one task owner/integrator; run independent work in parallel only when safe, otherwise sequentially. Never silently overwrite another participant's edits.
- Run relevant declared tests and checks; report exact commands, results, blockers, and limitations. A skipped or unavailable check is not a pass.
- Follow `.devkit/core/approval-governance.md`: no secrets in output, no destructive/high-risk action without explicit scoped human approval, and no production deployment without named human approval and recovery plan.
- Keep adapter-specific behavior in adapters. These rules do not make platform features available or replace human review, tests, or runtime controls.
