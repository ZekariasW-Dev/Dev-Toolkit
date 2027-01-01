# Dev Toolkit V10 Installation Guide

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer for local package inspection
- An authorized project directory
- A local checkout or local package tarball of Dev Toolkit V10

No paid AI API or network installer service is required. The CLI reads local files only.

## Run from a source checkout

```text
npm ci
npm run build
node dist/cli/index.js install --target <project-directory> --adapter github-copilot --dry-run
```

Review the preview, then repeat without `--dry-run`:

```text
node dist/cli/index.js install --target <project-directory> --adapter github-copilot
```

The interactive CLI requests confirmation. For automation:

```text
node dist/cli/index.js install --target <project-directory> --adapter github-copilot --yes --json
```

JSON mutation requires `--yes` or `--dry-run`.

## Inspect a local tarball

From this repository:

```text
npm ci
npm pack --dry-run
npm pack
```

`npm pack` creates a local `.tgz` package. Do not assume global installation or npm registry availability. A local tarball may be inspected, but publication requires separate approval and package metadata changes.

## Existing project installation

```text
node dist/cli/index.js install --target <existing-project> --adapter github-copilot --dry-run
```

The installer:

- detects stack markers read-only
- preserves unowned files
- stops a fresh install on a conflicting `AGENTS.md` or Copilot instruction file
- records owned files and digests in `.devkit/installer-manifest.json`
- creates backups before managed replacements/removals
- preserves local customizations during update

It does not merge instruction files or execute project scripts.

## GitHub Copilot adapter

The default and only implemented adapter is `github-copilot`. Use:

```text
--adapter github-copilot
```

Other adapter names fail explicitly. VS Code Copilot file formats are copied into the project, but runtime discovery and behavior are not certified. Follow [GitHub Copilot adapter documentation](../adapters/GITHUB-COPILOT.md).

## Update

```text
node dist/cli/index.js update --target <project-directory> --dry-run
node dist/cli/index.js update --target <project-directory> --yes
```

Update writes unchanged installer-owned files. Modified or newly conflicting files are preserved and reported.

## Doctor

```text
node dist/cli/index.js doctor --target <project-directory>
node dist/cli/index.js doctor --target <project-directory> --json
```

Doctor checks the manifest, owned files, YAML/configuration, internal references, Copilot adapter files, version, and stack markers. It does not execute project tests or scripts.

## Uninstall

```text
node dist/cli/index.js uninstall --target <project-directory> --dry-run
node dist/cli/index.js uninstall --target <project-directory> --yes
```

Uninstall removes only unchanged installer-owned files. Modified and unowned files remain. Backups are retained for manual recovery.

## Interrupted installation and rollback

If a transaction journal is present, retry the operation or run `doctor` to inspect it. Doctor does not mutate. An update/install/uninstall retry performs digest-checked recovery:

```text
node dist/cli/index.js doctor --target <project-directory>
node dist/cli/index.js install --target <project-directory> --adapter github-copilot
```

Recovery never overwrites paths whose contents changed unexpectedly. Review `.devkit/installer-backups/` and the manifest manually if recovery reports conflicts.

## Exit codes

- `0`: operation completed cleanly
- `1`: invalid input or operation failure
- `2`: conflicts or diagnostic issues
