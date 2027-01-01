# Quick Start

## Prerequisites

- Node.js 20 or newer
- npm
- A project directory you are authorized to modify

## Build the local CLI

```text
npm ci
npm run build
```

This creates `dist/cli/index.js`.

## Preview installation

From this checkout:

```text
node dist/cli/index.js install --target <project-directory> --adapter github-copilot --dry-run
```

The preview reports detected stack hints, managed files, conflicts, and backup/operation expectations. It does not create the target directory or modify files.

## Install

In an interactive terminal:

```text
node dist/cli/index.js install --target <project-directory> --adapter github-copilot
```

Confirm the prompt. For non-interactive use:

```text
node dist/cli/index.js install --target <project-directory> --adapter github-copilot --yes
```

To keep machine-readable stdout, add `--json`. JSON mutation requires `--yes` or `--dry-run`.

The only implemented adapter is `github-copilot`. Existing unowned files are preserved and reported as conflicts.

## Check or manage

```text
node dist/cli/index.js doctor --target <project-directory>
node dist/cli/index.js update --target <project-directory> --dry-run
node dist/cli/index.js uninstall --target <project-directory> --dry-run
```

Remove `--dry-run` only after reviewing the preview. Update and uninstall require confirmation in interactive use or `--yes` in non-interactive use.

## Validate the repository

```text
npm test
python -m pip install --requirement requirements-test.txt
python -m unittest discover -s tests -v
python scripts/validate.py --run-tests --output-dir docs/validation
```
