# Troubleshooting

## Conflict aborts installation

Symptoms: exit code `2`, a conflict on `AGENTS.md` or `.github/copilot-instructions.md`.

An existing unowned file is not overwritten. Merge or relocate it, then retry the dry-run. Do not use `--yes` to bypass conflict review.

## Modified managed file is preserved

The update or uninstall command reports a modified ownership path. Review the backup and local modification before deciding whether to merge it manually.

## Interrupted transaction

Run:

```text
node dist/cli/index.js doctor --target <project-directory>
```

Use the transaction journal and backup directory to understand partial changes. A retry performs digest-checked recovery and may preserve unexpected modifications rather than overwrite them.

## Unsupported adapter

Only `github-copilot` is implemented. Future names fail explicitly. Do not assume that copying files makes another adapter supported.

## Invalid target or path

The CLI rejects missing targets, traversal, reserved Windows names, unsafe symlinks, and paths outside the project root. Choose an authorized existing project directory or allow install to create a new target directory.

## JSON mutation command is rejected

Mutating commands in `--json` mode require `--yes` or `--dry-run`. This prevents machine-readable output from mixing confirmation prompts.

## Stack detection is wrong or missing

Stack detection is a read-only hint based on project metadata. It does not execute scripts or infer a framework from filenames alone. Inspect the reported evidence and add project-specific profile instructions outside the V10 core if needed.

## Validation report says NOT TESTED

This is deliberate. It means evidence was unavailable or not run. A `NOT TESTED` item is not a pass. Common Phase 8 cases are Copilot runtime integration, hosted cross-OS CI, and npm advisory access.

## npm advisory returns HTTP 403

Treat the audit as `NOT TESTED`; do not claim a clean dependency audit. Re-run from a network with approved registry/advisory access and review the machine-readable result.
