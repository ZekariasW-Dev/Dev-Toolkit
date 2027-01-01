# Vercel Vibe Coding Platform Integration Audit

## Audit scope

This audit reviews the official Vercel example
[apps/vibe-coding-platform](https://github.com/vercel/examples/tree/main/apps/vibe-coding-platform)
for architecture reuse in Dev Toolkit V10.

Evidence source:

- Repository: `vercel/examples`
- Reviewed app commit: `687afb4fba21d554e5fd93fac549555722d3d56f`
- Live demo: [OSS Vibe Coding Platform](https://oss-vibe-coding-platform.vercel.app)
- Repository license: MIT, via `license.md`
- App license inherits the repository MIT license unless a more specific app notice exists.
- App package: Next.js, React, AI SDK v6, Vercel AI Gateway, Vercel Sandbox, Tailwind, shadcn/ui.
- No app test files or test script were found in the reviewed app.

This is an architecture and integration audit, not a security certification or runtime integration test.

## Executive result

The Vercel example is a useful reference architecture for a vibe-coding control plane:

- chat generation;
- streamed AI tool calls;
- ephemeral sandbox lifecycle;
- generated file upload;
- command execution and logs;
- public preview URL;
- browser file exploration;
- stderr-based automatic error repair.

It is not, by itself, an agent-agnostic, stack-agnostic V10 module. It is tightly coupled to Next.js, Vercel AI Gateway, Vercel Sandbox, Vercel deployment, BotID, and Vercel-specific UI/state types.

V10 should adapt portable concepts behind provider-neutral contracts. It should not import the application as a monolithic feature or bypass V10 specifications, approvals, evidence, or sandbox policy.

## Source architecture

```mermaid
flowchart LR
    U[User prompt] --> H[Next.js chat UI]
    H --> C[/api/chat]
    C --> G[Vercel AI Gateway]
    G --> M[AI model]
    C --> T[AI SDK tools]
    T --> S[Vercel Sandbox]
    T --> F[Remote file operations]
    T --> R[Command execution]
    R --> L[NDJSON logs]
    S --> P[Exposed preview port]
    L --> E[Error monitor]
    E --> C
    P --> H
```

### Application structure

The upstream app uses:

- Next.js App Router UI and API routes;
- `@ai-sdk/react` chat state;
- `ai` v6 streaming and tool-call primitives;
- `@ai-sdk/gateway` for multi-model routing;
- `@vercel/sandbox` for sandbox creation, file access, commands, URLs, and status;
- Zustand for generated-file, command, URL, and sandbox state;
- SWR and polling for file/command data;
- BotID for bot detection on chat and error endpoints;
- a settings UI for model, reasoning effort, and automatic error fixing;
- a message stream containing custom data parts for sandbox, files, commands, preview URL, and errors.

### AI SDK integration

The chat route:

- validates model ID against a static supported-model list;
- maps model IDs to gateway provider options;
- streams text/tool calls;
- stops after 20 steps;
- exposes four tools:
  - create sandbox;
  - generate files;
  - run command;
  - get sandbox URL.

Provider-specific details include:

- `@ai-sdk/gateway`;
- OpenAI provider options and encrypted reasoning content;
- Anthropic beta and cache-control options;
- fixed model IDs;
- a Vercel live-demo referrer/title.

### Sandbox and file operations

Sandbox creation:

- accepts timeout and exposed ports;
- defaults to 10 minutes and limits up to 45 minutes;
- returns a sandbox ID;
- exposes no persistent state beyond the sandbox instance.

Generated files:

- are produced through a second AI SDK stream;
- are uploaded to sandbox-relative paths;
- explicitly prohibit lock-file generation;
- have no visible path allowlist, normalization, or traversal validation in the tool source.

Command execution:

- accepts base command and argument array separately;
- supports optional `sudo`;
- supports waiting or detached execution;
- treats shell state as fresh between commands;
- streams command status and stdout/stderr.

The app has file read and command log API routes. The inspected source does not show user identity, tenant ownership, or authorization on sandbox API routes.

### Live preview and repair

Live preview is an iframe of a sandbox-exposed port URL.

The error monitor:

- watches stderr from background commands;
- debounces reports;
- summarizes errors through an AI route;
- sends a repair message through the chat stream;
- can auto-fix by default unless disabled.

This is a useful repair loop, but V10 must require repository/test evidence, bounded retry, and human approval before high-risk or external actions.

### Deployment

The repository README offers one-click Vercel deployment and `vc deploy`. The inspected app contains no explicit in-app GitHub/deployment API or rollback workflow. Deployment is therefore a provider capability/proposed integration, not an implemented V10 deployment adapter.

## V10 compatibility audit

| Capability | Existing V10 evidence | Vercel source evidence | Classification | Gap or integration choice |
|---|---|---|---|---|
| Natural-language project generation | AI Feature Development, AI Engineer | Chat prompt and generation tools | Reuse/adapt | V10 needs a specification-first generation workflow |
| LLM provider abstraction | AI hints and provider-neutral AI skill | AI Gateway + fixed Vercel provider mapping | Partial upstream only | V10 needs replaceable provider adapter contracts |
| Agent orchestration | Task/execution engine, AI Agent MCP skill | AI SDK tool loop, 20-step limit | Reuse/adapt | V10 needs explicit state/ownership/approval boundaries |
| MCP | AI Agent/MCP skill and registry | Not an MCP integration in the app | Missing runtime | MCP remains optional |
| Project specification | New-project, requirements/specification skills | Prompt-only initial context | Existing V10 stronger | Reuse V10 specification workflow |
| Architecture-aware generation | Architecture design/workflow | Prompt instructions, not repository architecture discovery | Missing/adapt | Add architecture and dependency context |
| Sandboxed execution | Approval/path governance, no sandbox runtime | Vercel Sandbox SDK | Provider-specific upstream | Add provider-neutral sandbox contract |
| File management | No sandbox/file runtime contract | File explorer and remote write/read routes | Missing/adapt | Add validated file operations and audit |
| Command/logging | Debugging and evidence skills | Streaming command logs and status | Partial | Add command allowlist, approval, redaction, and trace evidence |
| Live preview | No portable preview contract | Exposed sandbox port iframe | Missing/adapt | Add provider-neutral preview session lifecycle |
| Automatic repair | Debugging skill and error monitor pattern | Stderr monitor and AI fix loop | Reuse/adapt | Add bounded retries, tests, and approval |
| Testing | Automated Testing and quality gates | No test files/scripts in app | Existing V10 stronger | Map generated output to project tests |
| Security | Approval, permission, threat-model, secret, evidence policies | BotID and Vercel sandbox, but no visible user authorization model | V10 stronger | Add identity/tenant/tool/file/command policy |
| Deployment | Deployment/release workflows | README one-click Vercel deployment | Existing V10 stronger | Provider adapter only after approval |
| Cost/usage | AI latency/cost gates | Model choice and Gateway usage, no visible usage/cost UI | Missing/adapt | Add provider-neutral usage and budgets |

## Duplicates and improvements

### Reuse

- V10 specification, architecture, debugging, testing, security, evidence, and deployment workflows.
- V10 specialist roles and AI skills.
- V10 sequential orchestration and single-integrator conventions.
- V10 human approval and permission governance.
- V10 quality-gate and evidence result semantics.

### Adapt

- AI SDK streaming/tool-call data parts.
- Sandbox lifecycle and status events.
- File explorer and command log presentation.
- Stderr-triggered repair loop.
- Model selection and reasoning-effort UI.
- Live preview session concept.

### Improve beyond the upstream example

- No direct provider lock-in.
- Owner-confirmed project profile before generation.
- Architecture/spec artifacts before code generation.
- Sandbox file path validation and operation allowlists.
- Command approval, resource limits, network restrictions, and sudo denial by default.
- User/tenant isolation across sandboxes and file/command API routes.
- Audit events and redacted logs.
- Test-first repair increments.
- Explicit fallback, retry, rollback, and cost budgets.
- Deployment as a separately approved workflow.

## Provider status

| Provider | Category | Status | Evidence or limitation |
|---|---|---|---|
| Vercel AI Gateway | AI model/provider | Implemented upstream; planned for V10 | The example uses `@ai-sdk/gateway` and fixed model IDs. V10 has no provider adapter implementation. |
| OpenAI | AI provider | Planned requiring verification | Upstream gateway has an OpenAI GPT model mapping, but no V10 adapter. |
| Anthropic | AI provider | Planned requiring verification | Upstream gateway has Claude mappings and provider options, but no V10 adapter. |
| Google Gemini | AI provider | Planned requiring verification | No confirmed Gemini model mapping in the inspected app. |
| Local models | AI provider | Planned requiring verification | No local runtime/provider evidence in the app or V10. |
| Vercel Sandbox | Sandbox | Implemented upstream; planned for V10 | Vercel package is present upstream. V10 must add a provider-neutral contract before adapter implementation. |
| Docker isolated environments | Sandbox | Planned | No implementation evidence. |
| Other sandboxes | Sandbox | Planned/require verification | No implementation evidence. |
| Vercel deployment | Deployment | Implemented upstream as README/process; planned in V10 | No in-app deployment API was found. V10 deployment workflow is the authority. |
| AWS/Azure/GCP/other deployment | Deployment | Existing V10 planning; no provider implementation claim | Future adapters require evidence and approval. |

## Security findings and gaps

| ID | Severity | Evidence | Status |
|---|---|---|---|
| VIBE-AUD-001 | HIGH | Chat and error routes use BotID but the inspected source does not define user identity, tenant ownership, or authorization for sandbox APIs. | NEEDS VERIFICATION |
| VIBE-AUD-002 | HIGH | `runCommand` exposes optional `sudo` and no visible V10 command allowlist or approval gate. | NOT IMPLEMENTED |
| VIBE-AUD-003 | HIGH | Generated file paths are accepted by an LLM-generated schema without visible path normalization/traversal validation in V10. | NOT IMPLEMENTED |
| VIBE-AUD-004 | HIGH | Automatic error repair sends an AI follow-up and may rerun tools without V10 approval/task gates. | NOT IMPLEMENTED |
| VIBE-AUD-005 | MEDIUM | Sandbox timeout/ports are bounded upstream, but resource CPU/memory/disk/network policy is not visible. | NEEDS VERIFICATION |
| VIBE-AUD-006 | MEDIUM | Sandbox/file/command content and stdout/stderr can contain secrets or generated-code instructions. | NOT IMPLEMENTED |
| VIBE-AUD-007 | MEDIUM | No persistent audit trail or rollback model is visible in the app. | NOT IMPLEMENTED |
| VIBE-AUD-008 | MEDIUM | The app has no test script or test files in the inspected app package. | CONFIRMED |
| VIBE-AUD-009 | LOW | Model/provider selection is fixed to a static catalog and live gateway API. | PROVIDER-SPECIFIC |

## Exclusions

Do not include initially:

- direct copy of the Next.js application;
- provider-specific AI Gateway defaults in the canonical core;
- automatic public or production deployment;
- automatic background repair without a bounded approval/test loop;
- unrestricted shell, arbitrary package installation, or optional sudo;
- automatic secret discovery or environment dumping;
- local model support without runtime evidence;
- direct provider SDK selection per project;
- bulk copying of Vercel UI components or generated prompts.

## Proposed implementation file map

No implementation has started. A later approved phase should make only the following scoped changes.

### New canonical files

- `.devkit/skills/vibe-coding-platform.md`
- `.devkit/workflows/vibe-coding.md`
- `.devkit/templates/vibe-coding-generation-session.yaml`
- `.devkit/config/vibe-coding-providers.yaml`
- `.devkit/config/vibe-coding-sandbox.yaml`
- `docs/architecture/vibe-coding-platform.md`
- `docs/adr/ADR-VIBE-001-provider-sandbox-and-deployment-abstraction.md`
- `docs/integrations/vibe-coding/deployment-adapters.md`
- `docs/integrations/vibe-coding/security-model.md`
- `docs/integrations/vibe-coding/testing-strategy.md`

### New Copilot adapter files

- `.github/skills/vibe-coding/SKILL.md`
- `.github/prompts/vibe-code.prompt.md`
- `.github/instructions/vibe-coding.instructions.md` only if a stable file-matching use case is defined.

### Existing files to update after approval

- `.devkit/config/module-registry.yaml`
- `.devkit/config/quality-gates.yaml`
- `.devkit/config/stack-registry.yaml`
- `.devkit/config/agent-registry.yaml` only if a real adapter capability is verified
- `.devkit/workflows/new-project.md`
- `.devkit/workflows/new-feature.md`
- `.devkit/workflows/testing.md`
- `.devkit/workflows/deployment.md`
- `.devkit/workflows/security-audit.md`
- `.devkit/workflows/incident-response.md`
- `.devkit/skills/README.md`
- `.devkit/workflows/README.md`
- `.devkit/core/project-detection.md`
- `.github/copilot-instructions.md`
- `README.md`
- `docs/IMPLEMENTATION-ROADMAP.md`
- `scripts/validation_engine.py`
- `tests/skills/test_skill_definitions.py`
- `tests/workflows/test_workflows.py`
- `tests/adapters/test_copilot_adapter.py`
- `tests/validation/test_validation.py`

New runtime implementation should be placed under narrowly scoped source directories only after a
package/architecture owner approves the repository boundary. No installer assets or provider SDK
dependencies are proposed in this audit.

## Implementation order

1. Owner review and approval of this audit/specification.
2. Add module contracts, activation profile, and provider/sandbox schemas.
3. Add canonical skill/workflow and registry entries.
4. Add unit/contract tests before runtime providers.
5. Implement a provider-neutral sandbox interface and a disposable Docker fixture.
6. Implement Vercel Sandbox as an optional adapter only after runtime credential/network verification.
7. Implement model-provider adapters only after separate capability and data-transfer review.
8. Add generation UI and Copilot projection only after core contracts pass.
9. Add deployment provider adapters only after named human approval and rollback verification.

## Cost and dependency risks

- AI model tokens and requests.
- Sandbox compute and duration.
- Hosted preview infrastructure and ports.
- Command/log storage and tracing.
- Docker or provider runtime hosting.
- Package installation and model downloads.
- External deployment and monitoring.

No production cost can be authorized by this audit.
