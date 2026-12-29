# Dev Toolkit V10 — Installer Design

## Status and scope

The Phase 1 design is the approved safety baseline. Phase 6 implements the local-source installer as a TypeScript/Node.js package in the repository root. This document records the implemented interface and remaining platform/operational limits; it does not claim release or production certification.

## Design goals

- Support the agreed Windows, macOS, and Linux environments through one documented interface.
- Provide preview, install, validate, status, update, and remove operations.
- Be idempotent, recoverable after interruption, explicit about conflicts, and safe around user edits.
- Avoid requiring network access for local-source installs; make remote sources a later, explicit feature.
- Keep secrets out of configuration, manifests, logs, and generated content.
- Report exactly what changed and why; return meaningful non-zero status on errors.

## Proposed command interface

Implemented commands:

```text
devkit install [--target <directory>] [--adapter github-copilot] [--source <directory>] [--dry-run] [--yes] [--json]
devkit update [--target <directory>] [--source <directory>] [--dry-run] [--yes] [--json]
devkit doctor [--target <directory>] [--source <directory>] [--json]
devkit uninstall [--target <directory>] [--dry-run] [--yes] [--json]
```

The target defaults to the current directory. The source defaults to the package's bundled V10 content; `--source` selects a checked-out local source. GitHub Copilot is currently the only adapter. The CLI has no network or project-script execution path. Interactive changes require confirmation; non-interactive changes require `--yes`; dry-run requires neither. JSON mutation output requires `--yes` or `--dry-run`.

The payload is restricted to allowlisted Markdown/YAML toolkit and adapter content. The master repository's `.devkit/memory/` is excluded because it contains project-specific history; reusable project-context and decision templates are installed into that location instead.

No separate planning framework is used. A small built-in argument parser is sufficient for the four commands and avoids an unnecessary runtime dependency. `js-yaml` is the only runtime dependency, used to validate V10 YAML configuration and read the declared toolkit version.

## Lifecycle behavior

### Plan

Resolve the project root, selected adapter, source version, managed files, existing files, conflicts, and proposed actions. Report unsupported adapters and collisions before writes. Dry-run planning does not create the target directory or modify files.

### Install

Validate the local source and source paths, write only allowlisted toolkit/adapter targets, and record ownership and content digests in `.devkit/installer-manifest.json`. Existing unowned files abort a fresh install before writes. Writes use sibling temporary files and rename where supported, backed by a journal and digest-checked rollback. Filesystem crash guarantees remain OS/filesystem-dependent.

### Validate

The `doctor` command checks Node.js compatibility, manifest validity, managed-file presence/drift, V10 configuration YAML, internal Markdown references, required Copilot files, installed/source version status, and stack markers. It does not repair files, execute project scripts, or run the target project's test/build commands.

### Status

`doctor` reports the selected adapter, installed/source version, managed paths and drift, missing/corrupt configuration, broken internal links, and available updates. Stack detection inspects selected manifest filenames and dependency names only; it does not inspect `.env` files or print dependency values.

### Update

Show planned path actions before confirmation. Update only unchanged installer-owned paths. Preserve local changes, removed files, and new collisions; no three-way merge is attempted. Back up files before writes/removal. A failed transaction restores prior state when digest checks permit; a journal left by interruption is recovered on the next mutating command if affected paths still match expected digests.

### Remove

Remove only files recorded as installer-created and unchanged from the installed digest. Modified files and unowned files are preserved and reported. The manifest is removed after the operation; backup history is intentionally retained under `.devkit/installer-backups/` for manual recovery and must be reviewed/removed under project retention policy.

## Ownership and conflict policy

The installer must not assume that a path is safe to overwrite because it is a conventional agent filename.

For each managed path, record:

- normalized project-relative path
- owning module and adapter
- content digest and installed version
- whether content was created, merged, or adopted
- schema/manifest version

Conflict cases:

1. **Target absent:** create and record as managed.
2. **Target exists and is byte-identical:** treat as already installed if ownership is established; otherwise report/adopt only with explicit policy.
3. **Target exists with different content and is unowned:** stop and offer a non-destructive resolution (alternate target, manual merge, or explicit adoption).
4. **Managed target changed by user:** preserve it and show a diff; never overwrite during normal update/remove.
5. **Shared file receives multiple modules:** avoid by design where possible; otherwise use stable, delimited sections or a structured merge with deterministic ownership metadata and conflict tests.

Never use broad directory deletion as an uninstall strategy.

## Cross-platform requirements

- Normalize and validate paths; reject traversal outside the selected project root.
- Handle Windows drive letters, case-insensitive collisions, reserved names, and long paths; account for case-sensitive filesystems elsewhere.
- Avoid assuming a particular shell, line ending, executable bit, or symlink capability.
- Preserve text encoding and line endings when safely updating existing text files.
- Treat symlinks and junctions carefully; do not follow a target outside the project root without explicit approval.
- Use atomic rename/replacement when supported; provide documented recovery behavior where it is not.
- Validate permissions and report read-only/locked-file failures rather than silently skipping.
- Do not require administrator/root privileges for repository-local installation.

## Source and supply-chain model

Initial release recommendation: install from a checked-out local toolkit source and pinned version. Remote registries, auto-update, and dynamic downloads should be deferred until integrity and trust policy are approved.

If remote distribution is later enabled:

- Pin immutable versions and verify signed or otherwise authenticated release metadata.
- Verify module content digests before staging.
- Record source, version, digest, and provenance in the installed manifest.
- Do not execute module content during installation.
- Require review for newly introduced executable hooks or external dependencies.
- Provide an offline cache and deterministic resolution policy if offline use is required.

## Implementation technology decision

TypeScript and Node.js were selected for Phase 6 per the implementation request; the existing architecture did not require a different implementation language. The package targets Node.js 20 or newer. No CLI framework was added because the command/option surface is small. Package assets are bundled into the compiled package at build time; installation itself is local and network-free.

Distribution, signing, supported OS versions, and maintenance capacity remain open. The repository package is private and is not published by the build/test commands.

- availability without preinstalled runtimes
- reliable path and atomic-file operations on all supported OSes
- secure distribution and update channel
- testability and maintainability
- ease of local development and contribution

Do not let the installer's implementation language leak into module contracts or impose a stack on consuming projects.

## Security and privacy

- Run with the caller's permissions; never elevate automatically.
- Minimize filesystem reads and writes to the selected repository and explicit source.
- Avoid telemetry by default and do not contact a network in local-source mode.
- Redact sensitive values from errors and logs; do not collect environment dumps.
- Treat paths, manifests, and module metadata as untrusted; validate before use.
- Protect against path traversal, symlink escape, malformed manifests, dependency cycles, and unsafe archive extraction if archives are ever supported.
- Do not execute arbitrary install hooks. Any future executable extension mechanism requires a separate threat model, explicit opt-in, least privilege, and audit output.
- Make dry-run behavior non-mutating and test it as such.

## Validation and test plan

Test on every supported OS using temporary fixture repositories:

- Idempotent repeated install and stable plan output.
- New, identical, conflicting, modified, and deleted managed target cases.
- Update success, merge conflict, interruption, rollback, and retry.
- Remove created files while preserving modified or unowned files.
- Path traversal, symlink/junction escape, case collision, reserved names, and malformed input.
- Read-only/locked paths and insufficient permissions.
- Offline local installation and corrupted source rejection.
- Schema/module incompatibility and missing adapter capability failures.
- Machine-readable output and non-zero status for failure cases.

Phase 6 tests use Node's built-in test runner with temporary directories and assert filesystem state as well as command results. The tested cases include fresh and repeated install, existing instruction collisions, dry-run, modified managed files, update/backup, transaction rollback and interrupted recovery, uninstall, invalid/missing manifest, invalid YAML and broken links, unsupported adapter, CLI argument validation, and portable path checks. The current validation environment is Windows; macOS/Linux runtime tests are not claimed.

## Remaining decisions and limitations

1. Supported OS versions/filesystems and external runtime test coverage.
2. Package distribution channel, code signing, provenance, and release approval.
3. Whether a future CI mode should have a policy-controlled non-interactive approval mechanism beyond explicit `--yes`.
4. Policy for user-approved merge/adoption of existing shared instruction files; current behavior is fail-safe conflict and manual merge.
5. Any future remote-source support; current source resolution is local-only.
6. Backup retention/cleanup UX; backups are retained and are not deleted by uninstall.
7. Whether later versions should introduce a standalone `rollback` command; current rollback is transaction-scoped and automatic when safe.
8. Whether project commands/tests should be integrated into `doctor`; current doctor is read-only and does not execute target project scripts.

## Phase 6 implementation inventory

- Package entrypoint: `package.json` exposes `devkit`; `src/cli/` parses arguments and routes commands.
- `src/commands/` provides install, update, doctor, uninstall, and human-readable/JSON output.
- `src/engine/` contains allowlisted file selection, manifest ownership/digests, backup, conflict handling, source version, stack detection, and transaction recovery.
- `src/utils/` contains path validation, hashing, errors, and explicit confirmation.
- `scripts/copy-assets.mjs` bundles canonical V10 files and the Copilot adapter using a digest-tracked generated-assets manifest; it rejects unowned or locally modified build assets rather than recursively deleting them.
- `.devkit/templates/installation/` supplies generic project memory seeds; the install projection maps those templates to `.devkit/memory/` without copying master-repository memory.
- `tests/installer/` covers engine and built-CLI behavior using temporary projects.
- `README.md` documents build, package, commands, safety behavior, and current platform limitations.
