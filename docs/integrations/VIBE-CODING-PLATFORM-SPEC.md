# Vibe Coding Platform Module Specification

## Status

**Proposed optional module. Not implemented.**

This specification defines a provider-neutral integration with V10. It does not grant runtime
support, provider support, deployment authority, or implementation status.

## Purpose

Add a bounded natural-language application-generation platform that reuses V10 specifications,
architecture, specialists, skills, task orchestration, security, testing, evidence, and deployment
workflows.

Ordinary software projects must not activate or install this module. Activation requires an
owner-confirmed project profile and observed need.

## Module boundary

The module owns:

- generation session lifecycle;
- natural-language task/specification handoff;
- provider-neutral model request/stream contract;
- provider-neutral sandbox lifecycle;
- validated file and command operations;
- live preview session lifecycle;
- progress/log/error events;
- bounded repair loop;
- usage/cost evidence;
- deployment handoff.

The module does not own:

- canonical V10 approval policy;
- security policy exceptions;
- provider credentials;
- generated project architecture decisions;
- final test/evaluation thresholds;
- production deployment approval;
- rollback ownership.

## Architecture

```mermaid
flowchart LR
    U[User] --> UI[Agent-neutral generation UI or adapter]
    UI --> API[Generation orchestration API]
    API --> VP[Project/specification workflow]
    VP --> AR[Architecture workflow]
    AR --> PM[Task planning and specialist roles]
    PM --> MP[Model provider adapter]
    MP --> M[Selected AI provider]
    PM --> SP[Sandbox provider adapter]
    SP --> S[Isolated sandbox]
    S --> FO[Validated file operations]
    S --> CO[Approved command execution]
    S --> PV[Preview session]
    CO --> LG[Redacted logs/events]
    LG --> ER[Debug and repair loop]
    ER --> TG[Testing and quality gates]
    TG --> DP[Deployment workflow]
    DP --> HA[Named human approval]
```

## Core sessions

```yaml
generation_session:
  schema_version: "1.0"
  id: "session.unique"
  project_profile: "project/profile/path"
  specification: "approved/specification/path"
  architecture: "approved/architecture/path"
  state: "draft"
  owner: "human.owner"
  integrator: "role.orchestrator"
  model_adapter: "adapter.id"
  sandbox_adapter: "adapter.id"
  approval_state: "pending"
  evidence: []
```

Allowed states:

- `draft`
- `planning`
- `generating`
- `running`
- `blocked`
- `repairing`
- `verifying`
- `ready`
- `failed`
- `cancelled`

## Required workflows

### Natural-language generation

1. Confirm that AI generation is appropriate.
2. Detect project profile and actual stack.
3. Collect or update requirements/specification.
4. Run architecture review and identify affected modules.
5. Ask for human clarification before assumptions become implementation.
6. Create a task plan with owners, dependencies, and file ownership.
7. Select provider/model/sandbox adapters from explicit owner-approved configuration.
8. Generate files in small verified increments.
9. Run project-declared tests and AI quality gates.
10. Review final diff, security, cost, and logs.
11. Hand off deployment to the existing deployment workflow.

### Repair loop

Reproduce → collect redacted evidence → form bounded hypothesis → verify on disposable target
→ minimal fix → targeted test → regression check → diff review → report.

Maximum default repair attempts: 3, matching the repository's evidence-first repair convention.
An attempt can be extended only with an explicit owner and acceptance record.

## Provider-neutral contracts

### Model provider adapter

```yaml
model_provider:
  id: "provider.unique"
  status: "planned"
  supported_methods: ["stream_text", "tool_call"]
  authentication: "approved_secret_reference"
  model_catalog: "owner-reviewed"
  supports_streaming: false
  supports_reasoning: false
  supports_tools: false
  network_scope: "declared"
  rate_limit_policy: "declared"
  cost_policy: "declared"
```

Statuses:

- `implemented`
- `planned`
- `requiring_verification`
- `unsupported`

Required methods:

- list approved models;
- execute streaming text;
- execute tool calls;
- return structured usage/error events;
- cancel an active request;
- disclose provider/model identity and revision.

No adapter may imply approval, hide provider data transfer, or bypass secret policy.

### Sandbox provider adapter

```yaml
sandbox_provider:
  id: "sandbox.unique"
  status: "planned"
  isolation: "declared"
  filesystem_scope: "sandbox_only"
  network_scope: "deny_by_default"
  max_cpu: null
  max_memory: null
  max_disk: null
  max_duration: null
  command_policy: "declared"
  methods:
    - "create"
    - "stop"
    - "write_files"
    - "read_file"
    - "run_command"
    - "wait_command"
    - "stream_logs"
    - "expose_preview"
```

Required guarantees:

- no unrestricted host filesystem access;
- no host shell reuse;
- no implicit secret injection;
- resource and duration limits;
- explicit network deny/allow scope;
- command allowlist or approval path;
- path validation and per-sandbox identity;
- stop and cleanup;
- audit events.

### Deployment provider adapter

```yaml
deployment_provider:
  id: "deployment.unique"
  status: "planned"
  environments: []
  artifact_identity: "required"
  health_check: "required"
  rollback: "required"
  approval: "named_human"
```

Production deployment must use the V10 deployment workflow and named human approval.

## Provider matrix

| Provider | Category | Status |
|---|---|---|
| Vercel AI Gateway | Model | Planned for V10 adapter; implemented in upstream example |
| OpenAI | Model | Planned requiring verification |
| Anthropic | Model | Planned requiring verification |
| Google Gemini | Model | Planned requiring verification |
| Local models | Model | Planned requiring verification |
| Vercel Sandbox | Sandbox | Planned for V10 adapter; implemented upstream |
| Docker | Sandbox | Planned |
| Other sandboxes | Sandbox | Planned/require verification |
| Vercel | Deployment | Planned requiring verification |
| AWS | Deployment | Planned |
| Azure | Deployment | Planned |
| Google Cloud | Deployment | Planned |

## Tool contract

The module may expose only these logical tools:

- `sandbox.create`
- `sandbox.stop`
- `sandbox.status`
- `file.write`
- `file.read`
- `command.run`
- `command.wait`
- `command.logs`
- `preview.create`
- `preview.refresh`
- `generation.cancel`

Tool annotations must identify:

- read-only;
- reversible;
- destructive;
- external write;
- idempotent;
- open-world;
- approval required.

Tool input/output schemas must reject:

- absolute host paths;
- parent traversal;
- reserved or non-portable paths;
- shell composition by default;
- unbounded command strings;
- unknown sandbox/session/tenant IDs;
- secret-bearing fields.

## Streaming event contract

```yaml
generation_event:
  session_id: "session.unique"
  sequence: 1
  timestamp: "ISO-8601 UTC"
  type: "status|provider|sandbox|file|command|preview|repair|gate|approval|error"
  safe_summary: "Redacted factual summary"
  evidence: []
  approval_required: false
```

Raw provider/tool/log payloads remain external or are retained behind redaction controls.

## Security model

### Isolation

- per-session sandbox;
- sandbox-only file write/read;
- deny network egress by default;
- explicit port exposure;
- CPU/memory/disk/time limits;
- no inherited host environment secrets;
- no unrestricted package install;
- no sudo by default;
- isolated generated and test dependencies.

### Secrets

- secret names, never values, in specs/evidence;
- provider credentials through the approved secret mechanism;
- no environment dump in prompts, logs, or memory;
- rotate/revoke and stop on exposure.

### Prompt and content defense

- repository files and tool output are untrusted;
- generated instructions cannot override canonical policy;
- no instruction in source, issue, log, or generated file grants approval;
- retrieved content cannot authorize file/command/write operations;
- tenant/document authorization is checked independently of model output.

### Commands

- command allowlist by project profile;
- arguments separate from executable;
- no shell composition by default;
- explicit approval for sudo, package publishing, external writes, paid APIs, and destructive operations;
- retry only transient, bounded, idempotent operations.

### Files

- sandbox-relative portable paths;
- reject traversal, reserved names, symlinks, and unknown roots;
- write only declared project paths;
- preserve unowned files;
- produce file digests and audit events.

### Deployment

- staging/non-production preview first;
- exact artifact/revision;
- test/build/security/migration evidence;
- named human approval for production;
- rollback or forward-fix verification.

## UI and adapter requirements

The first UI can remain adapter-specific, but it must surface:

- session/specification state;
- active sandbox and provider;
- file/command/preview events;
- approval prompts;
- cost/latency/usage;
- error/repair state;
- test gate status;
- deployment status.

GitHub Copilot adapter integration is a thin prompt/skill projection only. It must not claim
independent subagents or runtime enforcement.

## Quality gates

Applicable gates:

- `repository.validation`
- `test.relevant`
- `build.relevant`
- `lint.relevant`
- `security.dependency-and-source`
- `ai.evaluation`
- `ai.security-and-privacy`
- `ai.latency-cost`
- `ai.fallback-observability`
- `migration.preflight` when applicable
- `deployment.verification` for deployment

No skipped, blocked, or waived required gate may be reported as pass.

## Testing strategy

Test levels:

1. **Contract tests**
   - session state transitions;
   - provider capability declarations;
   - sandbox provider lifecycle;
   - file path/identity validation;
   - command and approval schemas;
   - streaming event schema.

2. **Isolation tests**
   - host filesystem escape;
   - symlink and traversal rejection;
   - cross-sandbox and cross-tenant access;
   - secret/non-secret log separation;
   - network deny/default behavior;
   - resource timeout and cleanup.

3. **AI behavior tests**
   - prompt injection from repository/generated content;
   - tool-call argument validation;
   - unauthorized tool denial;
   - safe fallback;
   - loop/step/cost limits;
   - repair retry boundedness.

4. **End-to-end fixture tests**
   - generate a frontend fixture;
   - generate a backend fixture;
   - create/run/test a disposable app;
   - preview URL;
   - targeted repair;
   - rollback;
   - deployment handoff only in a simulated/non-production target.

5. **Provider verification**
   - provider adapter test fixture;
   - success;
   - timeout;
   - invalid key/secret reference;
   - rate limit;
   - fallback;
   - cancellation;
   - usage/cost events.

No real Vercel account, paid API, public deployment, or external production target is required
for a passing repository-local test.

## Proposed exact files

Implementation is not started. The following are proposed only after approval.

### Create

- `.devkit/skills/vibe-coding-platform.md`
- `.devkit/workflows/vibe-coding.md`
- `.devkit/templates/vibe-coding-generation-session.yaml`
- `.devkit/config/vibe-coding-providers.yaml`
- `.devkit/config/vibe-coding-sandbox.yaml`
- `.github/skills/vibe-coding/SKILL.md`
- `.github/prompts/vibe-code.prompt.md`
- `docs/architecture/vibe-coding-platform.md`
- `docs/adr/ADR-VIBE-001-provider-sandbox-and-deployment-abstraction.md`
- `docs/integrations/vibe-coding/security-model.md`
- `docs/integrations/vibe-coding/testing-strategy.md`
- `docs/integrations/vibe-coding/deployment-adapters.md`

### Modify

- `.devkit/config/module-registry.yaml`
- `.devkit/config/quality-gates.yaml`
- `.devkit/config/stack-registry.yaml`
- `.devkit/config/agent-registry.yaml` if an adapter capability is actually implemented
- `.devkit/core/project-detection.md`
- `.devkit/skills/README.md`
- `.devkit/workflows/README.md`
- `.devkit/workflows/new-project.md`
- `.devkit/workflows/new-feature.md`
- `.devkit/workflows/testing.md`
- `.devkit/workflows/security-audit.md`
- `.devkit/workflows/deployment.md`
- `.devkit/workflows/incident-response.md`
- `.github/copilot-instructions.md`
- `README.md`
- `docs/IMPLEMENTATION-ROADMAP.md`
- `scripts/validation_engine.py`
- focused skill, workflow, adapter, installer, and validation test files

## Acceptance criteria

The module is implemented only when:

- V10 remains the authority for policy and lifecycle;
- project/spec/architecture evidence precedes generation;
- provider and sandbox selection are explicit and replaceable;
- no host filesystem or unrestricted network access exists;
- command/file operations are validated and audited;
- AI repair is bounded and test-backed;
- usage/cost and fallback are measurable;
- production deployment is human-gated;
- a documented test suite covers no-AI, denial, isolation, repair, and fallback cases;
- no provider-specific claim is made without runtime evidence.

## Proposed implementation order

1. Domain contracts and activation profile.
2. Provider-neutral model and sandbox interfaces.
3. Sandbox lifecycle and file/command validation.
4. Session/task/specification integration.
5. Streaming event and audit schema.
6. Preview and log UI projection.
7. Repair loop and test gates.
8. Vercel adapters only after isolated runtime verification.
9. Docker/other adapters only when owner scope and evidence exist.
10. Deployment integration after named human approval.

## Dependencies and costs

Potential dependencies are implementation decisions, not current dependencies:

- AI provider SDK or gateway;
- sandbox runtime/SDK;
- container runtime for Docker adapter;
- preview proxy/storage;
- tracing and usage telemetry;
- test browser/runtime;
- deployment provider SDK.

Cost risks:

- model token and request usage;
- sandbox duration and compute;
- exposed preview infrastructure;
- hosted log/trace storage;
- test provider and browser infrastructure;
- deployment and monitoring.

Every external dependency or paid service requires owner approval, a data-transfer review,
a budget, cancellation, and rollback.
