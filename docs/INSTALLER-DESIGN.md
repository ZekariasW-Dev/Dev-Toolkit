# Dev Toolkit V10 — Installer Design

## Status and scope

This is a design document only. No installer is implemented here. It describes a cross-platform lifecycle tool that installs selected, versioned toolkit modules into a project without taking ownership of unrelated files.

## Design goals

- Support the agreed Windows, macOS, and Linux environments through one documented interface.
- Provide preview, install, validate, status, update, and remove operations.
- Be idempotent, recoverable after interruption, explicit about conflicts, and safe around user edits.
- Avoid requiring network access for local-source installs; make remote sources a later, explicit feature.
- Keep secrets out of configuration, manifests, logs, and generated content.
- Report exactly what changed and why; return meaningful non-zero status on errors.

## Proposed command interface

Names and syntax are provisional:

```text
devtoolkit plan [options]
devtoolkit install [options]
devtoolkit validate [options]
devtoolkit status [options]
devtoolkit update [options]
devtoolkit remove [options]
```

Common options should identify the project root, selected adapter, selected modules, source/release version, and output format. Defaults must be printed in the plan. Destructive or externally visible actions require confirmation or an explicit non-interactive approval flag. Non-interactive mode must never silently resolve a content conflict by overwriting user data.

## Lifecycle behavior

### Plan

Resolve the project root, requested modules, dependency graph, adapter capability requirements, targets, existing files, and proposed actions. Report unsupported required capabilities, collisions, and required decisions before writes. Planning should not modify the repository.

### Install

Validate input and source integrity, create a transaction/staging area within the project, write only declared targets, validate generated content, then atomically promote changes as far as the filesystem permits. Record the successful result in a managed manifest. On failure, restore prior state where possible and report any recovery action needed.

### Validate

Check manifest/schema versions, module dependencies, generated-file digests or drift, adapter requirements, target existence, and available project quality gates. Validation must distinguish a clean install from user-edited managed content and must not “repair” by writing unless explicitly requested.

### Status

Report installed modules, adapter/version, managed paths, local drift, unresolved conflicts, and available updates. Do not expose secret values; ideally, do not inspect secrets at all.

### Update

Show version and file diffs before mutation. Preserve local changes by default. Update only paths still owned by the toolkit or use an explicit three-way merge strategy with conflict output. A failed update must leave the previous known-good installation recoverable.

### Remove

Remove only files recorded as toolkit-managed and unchanged from the installed digest, or files the user explicitly confirms after seeing the diff. Preserve user edits, shared files, and unowned files. Remove manifest entries for paths left in place and explain why.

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

No installer language or packaging format is selected. Decide after agreeing target OS versions, runtime availability, offline expectations, signing/distribution approach, and maintenance capacity. Candidates should be assessed against:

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

Installer tests should assert filesystem state before and after each operation, not only command text or exit status.

## Missing decisions before implementation

1. Supported OS versions and filesystems.
2. Repository-only versus user-level installation and precedence.
3. Installer language, distribution channel, code signing, and update policy.
4. Whether to support non-interactive CI installation and how approval is represented.
5. Canonical location for toolkit manifest and generated adapter content.
6. Merge policy for existing agent configuration and project-owned files.
7. Local-only initial release versus approved remote sources.
8. Logging, diagnostics retention, and any telemetry decision.
9. Whether project discovery reads configuration automatically and the consent boundary.
10. Minimum reliability guarantees for atomic writes, rollback, and interrupted operations.
