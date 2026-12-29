# Mobile Engineering

## Purpose

Implement mobile behavior consistent with the project's established framework, platform targets, and privacy policy.

## Trigger conditions

Use for mobile UI, lifecycle, navigation, storage, notifications, or device capability changes.

## Required context

Target OS/device range, user flow, framework evidence, permission/privacy policy, API behavior, and test setup.

## Inputs and outputs

Input: mobile acceptance criteria. Output: focused changes, platform notes, tests, and permission impact.

## Execution procedure

1. Detect React Native, Flutter, native, or other actual framework and target range.
2. Trace app lifecycle, permission denial, offline, storage, and deep-link behavior.
3. Implement minimal cross-platform behavior, isolating platform differences explicitly.
4. Validate builds/tests and report unavailable device/OS coverage.

## Relevant tools and commands

Use project-declared React Native or Flutter tooling only when present; never assume a mobile SDK is installed or install it implicitly.

## Validation and acceptance criteria

Supported targets build; lifecycle and denied-permission flows behave safely; accessibility and offline states are covered.

## Failure and stop conditions

Stop on unapproved sensitive permission, signing/release requirement, unsupported OS behavior, or missing target ownership.

## Security considerations

Use secure storage patterns already approved; minimize permissions and device identifiers; protect app signing materials.

## Practical example

An existing Flutter app may request camera permission only at the user action that needs it and provide a denial path; a React Native app should follow its own existing permission abstraction.

## Evaluation test cases

- Permission denial does not crash or silently grant alternate access.
- Offline/lifecycle state preserves data safely.
- No new framework or permission is introduced without approval.

## Core reference

[Approval governance](../core/approval-governance.md) defines permission and release authorization requirements.
