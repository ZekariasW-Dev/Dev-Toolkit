# Release Checklist

## Scope

- [ ] Release owner and target revision recorded
- [ ] Version and changelog reviewed
- [ ] License decision recorded
- [ ] Package name availability explicitly checked
- [ ] Publishing authority approved

## Repository

- [ ] README and release docs accurate
- [ ] Required phase artifacts exist
- [ ] No unrelated worktree edits included
- [ ] No secrets or secret-bearing output in reports
- [ ] Link and reference validation passes

## Build and test

- [ ] `npm ci --ignore-scripts`
- [ ] `npm test`
- [ ] Python contract tests pass
- [ ] Phase 7 validator passes static checks
- [ ] `npm pack --dry-run --json`
- [ ] Tarball installed and smoke-tested in a temporary directory
- [ ] Windows, macOS, and Linux evidence available

## Security

- [ ] Secret scan reviewed
- [ ] Dependency advisory review available
- [ ] GitHub Actions permissions read-only
- [ ] Pull-request workflow secrets remain disabled for untrusted code
- [ ] Third-party actions pinned

## Release decision

- [ ] Critical and high findings closed or accepted by named owner
- [ ] NOT TESTED items reviewed and explicitly dispositioned
- [ ] Compatibility claims match evidence
- [ ] Changelog and known limitations accurate
- [ ] Manual package publication approval obtained
- [ ] Manual GitHub publication approval obtained

No checklist item itself grants publishing authority. This repository's release workflows prepare artifacts only.
