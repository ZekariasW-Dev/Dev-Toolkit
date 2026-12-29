# Dev Toolkit V10 — Adapter Compatibility

## Purpose and status

This document defines a capability-based compatibility model for agent integrations. The GitHub Copilot file-format mapping was checked against official VS Code documentation on 2026-12-29, but no installed product/version was runtime-tested; its registry status remains unverified. Other listed products remain planning targets. Compatibility must be verified against current vendor documentation and installed product versions before runtime support is claimed.

## Compatibility model

Do not treat “supports Dev Toolkit” as one yes/no property. For every adapter, report:

1. **Product and tested version range**
2. **Host/OS conditions** that affect loading or execution
3. **Capability support**: native, generated approximation, external/manual, or unavailable
4. **Validation method and date**
5. **Known limitations and required user action**

Use the following support states:

- **Native:** product provides a documented mechanism with suitable behavior.
- **Projected:** adapter emits product-specific content that represents the canonical construct, with any behavioral difference disclosed.
- **Manual:** human can use the canonical material, but the product does not integrate it natively.
- **Unsupported:** no dependable mapping; required uses must fail validation or be omitted with a clear warning.
- **Unverified:** no evidence yet; never present as supported.

“Projected” does not mean behaviorally identical. The adapter may not weaken mandatory security controls or imply execution guarantees absent from the product.

## Canonical capability groups

The capability registry should use stable identifiers independent of vendor terminology. Proposed groups:

- `instructions`: persistent repository or workspace guidance
- `skills`: discoverable, bounded reusable procedures
- `workflows`: multi-step orchestration and handoffs
- `specialist_roles`: role/persona definitions with scoped duties
- `tool_permissions`: allow/deny/approval controls over tools and actions
- `lifecycle_hooks`: events around prompt, tool, task, or repository lifecycle
- `context_sources`: rules for providing files, symbols, and project metadata
- `quality_gates`: checks that block, warn, or record evidence
- `security_policy`: mandatory controls, risk escalation, and exception workflow
- `structured_outputs`: constrained output formats and machine-readable results
- `local_commands`: repository-local user-invoked commands
- `remote_services`: hosted APIs, registries, or orchestration services

Capability definitions must distinguish content portability from execution portability. A markdown workflow may be readable everywhere while its automatic invocation, tool access, or gate enforcement is not.

## Adapter registry target

All entries below are **unverified planning targets**. Product feature names, configuration formats, versions, and availability may differ by edition, subscription, IDE/CLI, host OS, and vendor changes.

| Adapter target | Initial posture | Main compatibility questions to validate |
|---|---|---|
| GitHub Copilot in VS Code | File formats documentation-reviewed; runtime unverified | Validate a supported VS Code/Copilot version and harness; confirm runtime discovery, precedence, skill/agent selection, and actual tool behavior. Prompt files are Local-only and scheduled for removal by February 2027 |
| Claude Code | Future, unverified | CLI configuration, project-local instruction and skill mechanisms, hooks/tool permission behavior, and team policy distribution |
| Kiro | Future, unverified | IDE/workspace steering, spec/workflow features, agent/action configuration, and availability by edition |
| Codex | Future, unverified | CLI/app surfaces, repository guidance, skills, approval/sandbox controls, and configuration precedence |
| Cursor | Future, unverified | IDE rules, command/agent support, project vs user scope, and version-specific behavior |
| Windsurf | Future, unverified | Workspace guidance, workflow/agent mechanisms, tool controls, and feature availability |
| Roo Code | Future, unverified | Mode/role configuration, rules, MCP/tool permissions, and extension version compatibility |
| Cline | Future, unverified | Rules, workflows, custom modes, tool approvals, and extension version compatibility |
| OpenCode | Future, unverified | Configuration, agent/command/skill mechanisms, plugin boundaries, and runtime version compatibility |

No support claim should be inferred from this planning table. Populate exact version ranges, evidence, and test date before release.

## Mapping rules

1. Keep canonical content authoritative; generated adapter files should identify their source module/version where practical.
2. Map only semantics that can be represented. Preserve a clear distinction between instructions and enforced controls.
3. Fail validation for missing required capabilities; allow optional capabilities to be skipped only with a visible report.
4. Emit product-native files only within the adapter's declared targets and installer ownership manifest.
5. Do not translate policy into weaker defaults to make an adapter appear compatible.
6. Preserve human approval requirements when a target product's mechanism is advisory or unavailable.
7. Keep vendor-specific extensions out of the canonical contract unless a real cross-adapter use case justifies promotion.
8. Test precedence when product, user, workspace, repository, and generated instructions overlap.
9. Require deterministic generation where possible; fixture-test exact outputs and validate against the target product.
10. Record the product version, adapter version, capability set, and validation date for every compatibility claim.

## Compatibility test suite

For each adapter release, test:

- Fresh installation into a clean fixture and repeat installation for idempotency.
- Correct file placement and declared precedence at each supported scope.
- Capability reporting for native, projected, manual, and unsupported cases.
- Preservation of user edits and conflict behavior when generated targets already exist.
- Correct rendering/encoding and path behavior on each supported OS.
- Policy and permission mapping, including unsupported high-risk action controls.
- Workflow/skill discoverability and handoff behavior where the product exposes them.
- Product upgrades or configuration changes within the claimed version range.
- Removal and update without deleting unowned content.
- Documentation matching observed behavior, including negative cases.

Tests should separate static output validation from actual product integration tests. A passing schema test alone does not establish that the agent loads or obeys the generated configuration.

## Known compatibility limitations

- Agent products use different configuration models and may not expose equivalent primitives.
- A product may treat instructions as advisory rather than enforceable policy.
- Some features may exist only in one interface (IDE vs CLI), edition, or release channel.
- Agent-specific native workflows, hooks, and tool APIs can be impossible to project portably.
- Product updates may change discovery rules, precedence, or security behavior without a core toolkit change.
- A cross-platform installer cannot guarantee identical runtime behavior inside each agent host.
- Without a validated version matrix, adapters are unverified, even if generated files look plausible.
- The Copilot adapter's `.github/prompts/*.prompt.md` files target the VS Code Local harness only; they are not Copilot Agent Mode slash commands and should not be a durable dependency.

## Release status template

An adapter support record should include:

```text
Adapter:
Adapter version:
Product/interface:
Tested product versions:
Supported operating systems:
Capabilities (native/projected/manual/unsupported):
Required capabilities:
Validation commands and results:
Known limitations:
Last validated:
Maintainer:
```

## Open compatibility requirements

- Confirm Copilot's first supported surfaces and minimum versions.
- Define whether adapters may require optional external executables or network services.
- Decide policy for product preview/beta versions.
- Define how quickly supported adapters must track upstream breaking changes.
- Confirm if adapters are released together or independently.
