# Dev Toolkit V10 Installer

The `devkit` CLI installs the reusable V10 core and the GitHub Copilot for VS Code adapter into a project. It uses local bundled or local-checkout content only; it does not call a paid AI API, execute scripts from the target project, or access the network at install time.

## Requirements

- Node.js 20 or newer.
- A project directory you are authorized to modify.

## Build and package locally

```text
npm ci
npm test
npm pack
```

`npm pack` creates a local tarball containing the compiled CLI and V10 assets. This repository's npm package is private and is not published by these commands.

Install the local tarball globally if desired:

```text
npm install --global <path-to-dev-toolkit-v10-tarball>
```

Alternatively, run the compiled CLI directly with `node dist/cli/index.js`. The default content source is bundled in the package. `--source <directory>` selects a local Dev Toolkit V10 checkout for install/update; the source is read as files and never executed.

## Commands

```text
devkit install [--target <directory>] [--adapter github-copilot] [--source <directory>] [--dry-run] [--yes] [--json]
devkit update [--target <directory>] [--source <directory>] [--dry-run] [--yes] [--json]
devkit doctor [--target <directory>] [--source <directory>] [--json]
devkit uninstall [--target <directory>] [--dry-run] [--yes] [--json]
```

The target defaults to the current directory. The only implemented adapter is `github-copilot`; other adapter names fail explicitly. `install` and `update` detect stack markers read-only and report them without choosing a stack or running project commands.

Changes prompt for confirmation in an interactive terminal. Non-interactive writes require `--yes`; use `--dry-run` to preview without creating the target or changing files. With `--json`, mutating commands require `--yes` or `--dry-run` to keep stdout machine-readable.

## Ownership and conflict behavior

- The installer records each created path, its owner, source digest, and installed digest in `.devkit/installer-manifest.json`.
- Master-repository memory is not copied. The installer maps generic, stack-neutral project-context and decision templates into `.devkit/memory/` so the target project does not inherit the toolkit repository's private or stale project assumptions.
- Existing unowned files, including `AGENTS.md` and Copilot instruction files, are never silently overwritten. A collision stops a fresh install before writes; manually merge or relocate the existing file and retry.
- Update writes only unchanged installer-owned files. Modified, removed, or newly colliding files are reported and preserved.
- Uninstall deletes only unchanged files listed as installer-created in the manifest. Modified files and unowned files remain.
- Before replacement/removal, old bytes are stored under `.devkit/installer-backups/<transaction-id>/`. Backups are retained after uninstall for manual recovery; review and remove them only under your project's retention policy.
- A transaction journal supports digest-checked rollback. The next install/update/uninstall attempts safe recovery; paths changed since interruption are preserved and reported. `doctor` reports an outstanding journal without mutating files.
- The installer copies only Markdown and YAML content from its explicit allowlist, plus reusable memory seeds; it does not install arbitrary binaries, scripts, lockfiles, or target project content.
- `doctor` validates manifest shape, managed-file presence/drift, V10 YAML configuration, internal Markdown references, Copilot adapter files, installed/source version, and recognizable stack markers. It does not execute project tests or scripts.

Exit codes: `0` for a clean command, `1` for invalid input or operation errors, `2` for conflicts or diagnostic issues.

## Platform limitations

The implementation uses Node's cross-platform filesystem/path APIs and portable manifest paths. The current validation run is on Windows only; macOS and Linux runtime behavior has not been certified. Symlinked managed paths are rejected. Atomic replacement and permission behavior can differ by filesystem/OS; failures are surfaced and rollback is attempted, but filesystem-level crash guarantees are not universal. Remote sources, automatic merge of user instructions, non-Copilot adapters, telemetry, and installer self-update are not implemented.
