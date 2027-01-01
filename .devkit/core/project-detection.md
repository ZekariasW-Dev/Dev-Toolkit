# Project Detection

## Purpose

Project detection discovers repository facts and creates a project profile. It must never convert detection into an imposed technology choice.

## Detection rules

Detection is read-only until the result is accepted into project memory. For each finding, record:

```yaml
finding:
  evidence_class: observed
  category: language
  name: "TypeScript"
  source:
    - "package.json"
    - "tsconfig.json"
  confidence: 0.95
  confirmed_by_owner: false
```

Supported categories:

- `language`
- `framework`
- `package_manager`
- `database`
- `architecture`
- `test_system`
- `build_system`
- `deployment_system`
- `container_system`
- `workflow_system`
- `ai_hint`
- `vector_hint`

## Evidence order

Prefer explicit repository declarations over directory names and filenames:

1. manifest and lockfiles;
2. build, test, deployment, and container configuration;
3. source and test file extensions;
4. directory conventions;
5. framework-specific imports or generated configuration.

Never infer a database, framework, or deployment provider from a dependency alone when explicit configuration is absent.

## Categories

### Languages

Detect from manifests, compiler configuration, source extensions, and package metadata. Report the evidence and confidence; do not select one language as “primary” unless the repository itself makes that distinction.

### Frameworks

Detect framework declarations and configuration. Separate runtime framework use from build tooling or test libraries.

### Package managers

Detect package-manager files and lockfiles. Report the manager and version constraint only when evidenced. Do not install or switch managers during detection.

### Databases

Detect database libraries and configuration only as findings. Do not infer the production database from local defaults or development containers. Treat credentials and connection strings as sensitive.

### Architecture

Detect patterns such as monorepo, workspace, package boundary, service boundary, or client/server structure from explicit repository layout and configuration. Mark architectural interpretations as `inferred` unless supported by documentation or owner confirmation.

### Testing

Discover test frameworks, test directories, coverage configuration, and invoked test commands. Do not assume unit, integration, or end-to-end coverage.

### Build and deployment

Discover build scripts, CI workflows, containers, infrastructure declarations, and deployment configuration. Require separate owner confirmation before considering a target deployable or production.

## Project profile schema

```yaml
schema_version: "1.0"
profile:
  root: "."
  findings:
    - evidence_class: observed
      category: language
      name: "example-language"
      source: ["manifest-file"]
      confidence: 0.0
      confirmed_by_owner: false
  commands:
    build: null
    test: null
    lint: null
    deploy: null
  owner_confirmed: false
```

This schema is an example shape. Values must come from real detection; `0.0` and `null` are invalid as unvalidated completed findings. `profile.root` must be a repository-relative portable path.

## Stack registry reference

Use `stack-registry.yaml` for non-authoritative markers and confidence. A `manifest-or-config:technology` marker means confirm the named technology in that manifest/configuration; it is a hint, not proof of active or production use. Detection findings override registry names; repository policy overrides inferred findings.

## Validation and stop conditions

- Every finding requires a source and evidence class.
- Confidence must be a number between `0` and `1`.
- No finding may add an executed command or dependency by itself.
- Owner confirmation is required before treating an inferred stack choice as project policy.
- Stop when repository facts conflict or when reading required files would exceed a declared permission boundary.
- Report unsupported or unknown stacks honestly; do not substitute a generic implementation assumption.
