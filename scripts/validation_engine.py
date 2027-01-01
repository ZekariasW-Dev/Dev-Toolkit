from __future__ import annotations

import fnmatch
import json
import os
import re
import subprocess
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any
from urllib.parse import unquote, urlsplit

import yaml


STATUSES = {"PASS", "FAIL", "WARNING", "NOT TESTED"}
SEVERITIES = {"critical", "high", "medium", "low", "info"}
SKIP_DIRECTORIES = {".git", "node_modules", "dist", "dist-tests", "__pycache__", ".venv"}
AGENT_SECTIONS = (
    "Role and mission", "Responsibilities", "Required input", "Context to inspect",
    "Execution procedure", "Expected deliverables", "Quality standards",
    "Validation requirements", "Boundaries and prohibited actions",
    "Escalation and human approval conditions", "Handoff format",
)
SKILL_SECTIONS = (
    "Purpose", "Trigger conditions", "Required context", "Inputs and outputs",
    "Execution procedure", "Relevant tools and commands", "Validation and acceptance criteria",
    "Failure and stop conditions", "Security considerations", "Practical example",
    "Evaluation test cases",
)
WORKFLOW_SECTIONS = (
    "Purpose and trigger", "Preconditions", "Required context", "Required specialist roles",
    "Required skills", "Step-by-step execution", "Input and output artifacts",
    "Approval checkpoints", "Quality gates", "Validation commands",
    "Failure and stop conditions", "Rollback or recovery", "Completion criteria",
    "Final report format",
)
RISK_LEVELS = {"low", "medium", "high", "critical"}
CAPABILITY_STATES = {"native", "projected", "manual", "unsupported", "unverified"}


class V10Loader(yaml.SafeLoader):
    pass


V10Loader.yaml_implicit_resolvers = {
    key: [(tag, pattern) for tag, pattern in resolvers if tag != "tag:yaml.org,2002:bool"]
    for key, resolvers in yaml.SafeLoader.yaml_implicit_resolvers.items()
}
V10Loader.add_implicit_resolver(
    "tag:yaml.org,2002:bool",
    re.compile(r"^(?:true|false)$", re.IGNORECASE),
    list("tTfF"),
)


def _construct_mapping(loader: V10Loader, node: yaml.MappingNode, deep: bool = False) -> dict[Any, Any]:
    result: dict[Any, Any] = {}
    for key_node, value_node in node.value:
        key = loader.construct_object(key_node, deep=deep)
        try:
            hash(key)
        except TypeError as error:
            raise yaml.constructor.ConstructorError(
                "while constructing a mapping",
                node.start_mark,
                "unhashable mapping key",
                key_node.start_mark,
            ) from error
        if key in result:
            raise yaml.constructor.ConstructorError(
                "while constructing a mapping",
                node.start_mark,
                "duplicate mapping key",
                key_node.start_mark,
            )
        result[key] = loader.construct_object(value_node, deep=deep)
    return result


V10Loader.add_constructor(yaml.resolver.BaseResolver.DEFAULT_MAPPING_TAG, _construct_mapping)


@dataclass(frozen=True)
class Finding:
    id: str
    severity: str
    evidence: list[str]
    affected_file: str
    recommended_action: str
    status: str

    def as_dict(self) -> dict[str, Any]:
        return asdict(self)


class ValidationReport:
    def __init__(self) -> None:
        self.findings: list[Finding] = []
        self._counts: dict[str, int] = {}

    def add(
        self,
        category: str,
        status: str,
        severity: str,
        evidence: list[str],
        affected_file: str,
        recommended_action: str,
    ) -> None:
        if status not in STATUSES or severity not in SEVERITIES:
            raise ValueError("Invalid validation finding status or severity.")
        self._counts[category] = self._counts.get(category, 0) + 1
        finding_id = f"V10-{category}-{self._counts[category]:03d}"
        self.findings.append(
            Finding(finding_id, severity, evidence, affected_file, recommended_action, status)
        )

    def record_check(
        self,
        category: str,
        problems: list[tuple[str, str]],
        affected_file: str,
        recommendation: str,
        severity: str = "high",
    ) -> None:
        if not problems:
            self.add(
                category, "PASS", "info", ["All checks in this group passed."],
                affected_file, "No action required.",
            )
            return
        for evidence, file_path in problems:
            self.add(category, "FAIL", severity, [evidence], file_path or affected_file, recommendation)

    def has_failures(self) -> bool:
        return any(item.status == "FAIL" for item in self.findings)

    def to_dict(self, root: Path, environment: dict[str, str] | None = None) -> dict[str, Any]:
        statuses = {status: sum(item.status == status for item in self.findings) for status in sorted(STATUSES)}
        not_tested = [item.id for item in self.findings if item.status == "NOT TESTED"]
        failures = [item.id for item in self.findings if item.status == "FAIL"]
        return {
            "schema_version": "1.0",
            "generated_at": __import__("datetime").datetime.now(__import__("datetime").timezone.utc).isoformat(),
            "repository": root.name,
            "environment": environment or {},
            "summary": {
                "status_counts": statuses,
                "release_readiness": "NOT_READY" if failures or not_tested else "READY_FOR_REVIEW",
                "release_blockers": failures,
                "unverified_areas": not_tested,
            },
            "findings": [item.as_dict() for item in self.findings],
        }


def strict_yaml_load(text: str) -> Any:
    return yaml.load(text, Loader=V10Loader)


def scan_secret_patterns(text: str) -> list[tuple[int, str]]:
    patterns = (
        ("private-key-marker", re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----")),
        ("aws-access-key", re.compile(r"\bAKIA[0-9A-Z]{16}\b")),
        ("github-token", re.compile(r"\bgh[pousr]_[A-Za-z0-9]{30,}\b")),
        ("github-fine-grained-token", re.compile(r"\bgithub_pat_[A-Za-z0-9_]{40,}\b")),
        (
            "credential-assignment",
            re.compile(
                r"""(?i)\b(?:api[_-]?key|client[_-]?secret|password|access[_-]?token|auth[_-]?token)\s*[:=]\s*(['"]?)([A-Za-z0-9/+=._-]{20,})\1"""
            ),
        ),
    )
    findings: list[tuple[int, str]] = []
    for line_number, line in enumerate(text.splitlines(), start=1):
        for name, pattern in patterns:
            if pattern.search(line):
                findings.append((line_number, name))
    return findings


def repository_files(root: Path) -> list[Path]:
    try:
        result = subprocess.run(
            ["git", "ls-files", "-co", "--exclude-standard", "-z"],
            cwd=root,
            capture_output=True,
            check=True,
            shell=False,
            timeout=10,
        )
        paths = [root / item for item in result.stdout.decode("utf-8").split("\0") if item]
        return sorted(path for path in paths if path.is_file() and not path.is_symlink())
    except (OSError, subprocess.SubprocessError, UnicodeDecodeError):
        paths: list[Path] = []
        for current, directories, filenames in os.walk(root, followlinks=False):
            directories[:] = sorted(name for name in directories if name not in SKIP_DIRECTORIES)
            for filename in filenames:
                path = Path(current) / filename
                if path.is_file() and not path.is_symlink():
                    paths.append(path)
        return sorted(paths)


def _relative(root: Path, path: Path) -> str:
    try:
        return path.relative_to(root).as_posix()
    except ValueError:
        return "repository"


def _text_files(root: Path, files: list[Path]) -> list[Path]:
    allowed = {
        ".md", ".yaml", ".yml", ".json", ".ts", ".mjs", ".js", ".py", ".txt",
        ".toml", ".xml", ".cs", ".csproj", ".props", ".lock", ".yml", ".gitignore",
    }
    return [
        path for path in files
        if path.suffix.lower() in allowed or path.name in {"AGENTS.md", ".gitignore"}
    ]


def _read_text(path: Path) -> str | None:
    try:
        return path.read_text(encoding="utf-8")
    except (UnicodeDecodeError, OSError):
        return None


def _mapping_errors(value: Any, required: set[str], allowed: set[str], label: str) -> list[str]:
    if not isinstance(value, dict):
        return [f"{label} must be a mapping."]
    missing = sorted(required - value.keys())
    unknown = sorted((str(key) for key in value.keys() - allowed))
    errors = []
    if missing:
        errors.append(f"{label} is missing required fields: {', '.join(missing)}.")
    if unknown:
        errors.append(f"{label} contains unknown fields: {', '.join(str(item) for item in unknown)}.")
    return errors


def _path_exists(root: Path, value: str) -> bool:
    if not isinstance(value, str) or not value or "\\" in value:
        return False
    relative = Path(value)
    return not relative.is_absolute() and ".." not in relative.parts and (root / relative).exists()


def _markdown_links(text: str) -> list[tuple[int, str]]:
    found = [(text.count("\n", 0, match.start()) + 1, match.group(1).strip()) for match in
             re.finditer(r"(?<!!)\[[^\]]+\]\(([^)]+)\)", text)]
    found.extend(
        (text.count("\n", 0, match.start()) + 1, match.group(1).strip())
        for match in re.finditer(r"(?m)^\s{0,3}\[[^\]]+\]:\s*(\S+)", text)
    )
    return found


def _frontmatter(text: str) -> tuple[Any, str] | None:
    match = re.match(r"\A---\r?\n(.*?)\r?\n---(?:\r?\n|\Z)", text, re.DOTALL)
    if not match:
        return None
    return strict_yaml_load(match.group(1)), text[match.end():]


class RepositoryValidator:
    def __init__(self, root: Path, cross_os_matrix_passed: bool = False) -> None:
        self.root = root.resolve()
        self.cross_os_matrix_passed = cross_os_matrix_passed
        self.report = ValidationReport()
        self.files = repository_files(self.root)
        self.by_relative = {_relative(self.root, path): path for path in self.files}

    def run(self) -> ValidationReport:
        self.validate_structure()
        self.validate_yaml_syntax()
        configs = self.validate_configuration()
        if configs:
            self.validate_catalogs(configs)
            self.validate_copilot()
            self.validate_workflows(configs)
            self.validate_versions(configs)
        self.validate_markdown_links()
        self.validate_duplicates_and_names(configs)
        self.validate_security(configs)
        self.validate_fixtures_and_ci()
        self.add_runtime_limitations()
        return self.report

    def validate_structure(self) -> None:
        required = [
            "AGENTS.md", "README.md", "package.json", "package-lock.json", "tsconfig.json",
            "docs/MASTER-ARCHITECTURE.md", "docs/IMPLEMENTATION-ROADMAP.md",
            "docs/ADAPTER-COMPATIBILITY.md", "docs/INSTALLER-DESIGN.md",
            ".devkit/core/approval-governance.md", ".devkit/config/toolkit.yaml",
            ".devkit/config/agent-registry.yaml", ".devkit/config/stack-registry.yaml",
            ".devkit/config/permissions.yaml", ".devkit/config/quality-gates.yaml",
            ".devkit/config/module-registry.yaml", ".github/copilot-instructions.md",
            ".github/workflows/validate.yml", "scripts/validate.py",
            "scripts/validation_engine.py", "tests/validation/test_validation.py",
            "tests/installer/stack-fixtures.test.mjs",
        ]
        missing = [item for item in required if not (self.root / item).is_file()]
        self.report.record_check(
            "STRUCT", [(f"Required repository file is missing: {item}.", item) for item in missing],
            "repository structure", "Restore or create the required project file.",
        )

        empty = []
        for path in self.files:
            try:
                if path.stat().st_size == 0:
                    empty.append(_relative(self.root, path))
            except OSError:
                empty.append(_relative(self.root, path))
        self.report.record_check(
            "EMPTY", [(f"Tracked or unignored file is empty: {item}.", item) for item in empty],
            "repository files", "Remove unintended empty files or add the required content.",
            severity="medium",
        )

    def validate_yaml_syntax(self) -> None:
        problems: list[tuple[str, str]] = []
        for path in self.files:
            if path.suffix.lower() not in {".yaml", ".yml"}:
                continue
            text = _read_text(path)
            if text is None:
                problems.append(("YAML file is not readable as UTF-8.", _relative(self.root, path)))
                continue
            try:
                strict_yaml_load(text)
            except (yaml.YAMLError, TypeError) as error:
                line = getattr(getattr(error, "problem_mark", None), "line", None)
                location = f" at line {line + 1}" if isinstance(line, int) else ""
                problems.append((f"YAML syntax or duplicate-key error{location}.", _relative(self.root, path)))
        self.report.record_check("YAML", problems, "YAML files", "Correct YAML syntax and remove duplicate keys.")

    def validate_configuration(self) -> dict[str, Any]:
        names = {
            "toolkit": ".devkit/config/toolkit.yaml",
            "agent-registry": ".devkit/config/agent-registry.yaml",
            "stack-registry": ".devkit/config/stack-registry.yaml",
            "permissions": ".devkit/config/permissions.yaml",
            "quality-gates": ".devkit/config/quality-gates.yaml",
            "module-registry": ".devkit/config/module-registry.yaml",
        }
        documents: dict[str, Any] = {}
        problems: list[tuple[str, str]] = []
        for name, relative in names.items():
            path = self.root / relative
            try:
                documents[name] = strict_yaml_load(path.read_text(encoding="utf-8"))
            except (OSError, TypeError, yaml.YAMLError):
                problems.append((f"Required configuration could not be loaded: {name}.", relative))
        self.report.record_check(
            "CONFIG", problems, "V10 configuration", "Restore the configuration and validate its documented schema.",
        )
        if len(documents) == len(names):
            schema_problems: list[tuple[str, str]] = []
            for name, document in documents.items():
                for message in schema_errors(name, document):
                    schema_problems.append((message, names[name]))
            self.report.record_check(
                "SCHEMA", schema_problems, "V10 configuration schemas",
                "Update configuration to the documented strict schema; remove unknown keys.",
            )
            references = documents["toolkit"].get("references", {})
            reference_problems: list[tuple[str, str]] = []
            if isinstance(references, dict):
                for section in references.values():
                    if not isinstance(section, dict):
                        continue
                    for target in section.values():
                        if isinstance(target, str) and not _path_exists(self.root, target):
                            reference_problems.append(("Toolkit configuration reference does not resolve.", ".devkit/config/toolkit.yaml"))
            self.report.record_check(
                "CONFIGREF", reference_problems, ".devkit/config/toolkit.yaml",
                "Update missing toolkit configuration references to existing repository paths.",
                severity="medium",
            )
        return documents

    def validate_catalogs(self, config: dict[str, Any]) -> None:
        registry = config.get("module-registry", {})
        agents_value = registry.get("agents", []) if isinstance(registry, dict) else []
        skills_value = registry.get("skills", []) if isinstance(registry, dict) else []
        workflows_value = registry.get("workflows", []) if isinstance(registry, dict) else []
        agents = agents_value if isinstance(agents_value, list) else []
        skills = skills_value if isinstance(skills_value, list) else []
        workflows = workflows_value if isinstance(workflows_value, list) else []
        catalog_problems: list[tuple[str, str]] = []
        ids: dict[str, str] = {}
        all_modules = agents + skills + workflows if all(
            isinstance(items, list) for items in (agents, skills, workflows)
        ) else []
        adapter_registry = config.get("agent-registry", {})
        adapter_registry = adapter_registry if isinstance(adapter_registry, dict) else {}
        capability_entries = adapter_registry.get("capabilities", []) if isinstance(adapter_registry, dict) else []
        capabilities = {
            item.get("id") for item in capability_entries
            if isinstance(item, dict) and isinstance(item.get("id"), str)
        } if isinstance(capability_entries, list) else set()
        known_ids = {
            item.get("id") for item in all_modules
            if isinstance(item, dict) and isinstance(item.get("id"), str)
        }
        for module in all_modules:
            if not isinstance(module, dict):
                catalog_problems.append(("Module registry entry must be a mapping.", ".devkit/config/module-registry.yaml"))
                continue
            module_id = module.get("id")
            source = str(module.get("path", ".devkit/config/module-registry.yaml"))
            if isinstance(module_id, str) and module_id in ids:
                catalog_problems.append((f"Duplicate module ID: {module_id}.", source))
            elif isinstance(module_id, str):
                ids[module_id] = source
            if not _path_exists(self.root, source):
                catalog_problems.append((f"Registered module path does not resolve: {source}.", source))
            dependencies = module.get("dependencies", [])
            dependencies = dependencies if isinstance(dependencies, list) else []
            for dependency in dependencies:
                if not isinstance(dependency, str) or dependency not in known_ids:
                    catalog_problems.append((f"Unresolved module dependency in {module_id}.", source))
            module_capabilities = module.get("capabilities", [])
            module_capabilities = module_capabilities if isinstance(module_capabilities, list) else []
            for capability in module_capabilities:
                if not isinstance(capability, str) or capability not in capabilities:
                    catalog_problems.append((f"Unknown capability in {module_id}.", source))
            if not isinstance(module.get("risk"), str) or module.get("risk") not in RISK_LEVELS:
                catalog_problems.append((f"Invalid risk level in {module_id}.", source))

        graph = {
            item["id"]: [
                dependency for dependency in item.get("dependencies", [])
                if isinstance(dependency, str)
            ]
            for item in all_modules
            if isinstance(item, dict) and isinstance(item.get("id"), str)
            and isinstance(item.get("dependencies", []), list)
        }
        visiting: set[str] = set()
        visited: set[str] = set()

        def visit(module_id: str) -> None:
            if module_id in visiting:
                catalog_problems.append(("Module dependency graph contains a cycle.", ids.get(module_id, ".devkit/config/module-registry.yaml")))
                return
            if module_id in visited:
                return
            visiting.add(module_id)
            for dependency in graph.get(module_id, []):
                if dependency in graph:
                    visit(dependency)
            visiting.remove(module_id)
            visited.add(module_id)

        for module_id in graph:
            visit(module_id)

        for module, sections, category in (
            *((item, AGENT_SECTIONS, "AGENT") for item in agents if isinstance(item, dict)),
            *((item, SKILL_SECTIONS, "SKILL") for item in skills if isinstance(item, dict)),
            *((item, WORKFLOW_SECTIONS, "WORKFLOW") for item in workflows if isinstance(item, dict)),
        ):
            relative = module.get("path", ".devkit/config/module-registry.yaml")
            text = _read_text(self.root / relative) if _path_exists(self.root, relative) else None
            if text is None:
                continue
            missing = [section for section in sections if f"## {section}" not in text]
            for section in missing:
                catalog_problems.append((f"{category.lower()} definition is missing section: {section}.", relative))
            if category == "WORKFLOW":
                lowered = text.lower()
                for required in ("one orchestrator", "sequential"):
                    if required not in lowered:
                        catalog_problems.append((f"Workflow is missing required safety language: {required}.", relative))
            if category == "SKILL":
                for required in ("practical example", "evaluation test cases", "failure and stop conditions"):
                    if required not in text.lower():
                        catalog_problems.append((f"Skill is missing required element: {required}.", relative))

        expected_counts = (19, 27, 13)
        actual_counts = (len(agents), len(skills), len(workflows))
        if actual_counts != expected_counts:
            catalog_problems.append((f"Catalog counts differ from the approved inventory: {actual_counts}.", ".devkit/config/module-registry.yaml"))
        self.report.record_check(
            "CATALOG", catalog_problems, ".devkit/config/module-registry.yaml",
            "Repair catalog entries, references, dependency edges, or required definition sections.",
        )

    def validate_copilot(self) -> None:
        problems: list[tuple[str, str]] = []
        github = self.root / ".github"
        instruction_paths = sorted((github / "instructions").glob("*.instructions.md"))
        agent_paths = sorted((github / "agents").glob("*.agent.md"))
        prompt_paths = sorted((github / "prompts").glob("*.prompt.md"))
        skill_dirs = sorted(path for path in (github / "skills").iterdir() if path.is_dir()) if (github / "skills").is_dir() else []
        if len(instruction_paths) != 7:
            problems.append(("Expected seven conditional instruction files.", ".github/instructions"))
        if len(agent_paths) != 4:
            problems.append(("Expected four user-selectable custom agent files.", ".github/agents"))
        if len(prompt_paths) != 8:
            problems.append(("Expected eight prompt files.", ".github/prompts"))
        if len(skill_dirs) != 7:
            problems.append(("Expected seven Copilot skill entrypoints.", ".github/skills"))

        definitions = [
            (path, {"name", "description", "applyTo"}, {"name", "description", "applyTo"}, "instruction")
            for path in instruction_paths
        ]
        definitions.extend(
            (path, {"name", "description"}, {"name", "description", "tools"}, "agent")
            for path in agent_paths
        )
        definitions.extend(
            (path, {"name", "description", "agent"}, {"name", "description", "argument-hint", "agent", "model", "tools"}, "prompt")
            for path in prompt_paths
        )
        for directory in skill_dirs:
            definitions.append((directory / "SKILL.md", {"name", "description"}, {"name", "description"}, "skill"))

        for path, required, allowed, kind in definitions:
            relative = _relative(self.root, path)
            text = _read_text(path)
            if text is None:
                problems.append((f"Required {kind} entrypoint is missing or unreadable.", relative))
                continue
            try:
                parsed = _frontmatter(text)
                if parsed is None:
                    raise ValueError("missing frontmatter")
                frontmatter, body = parsed
            except (yaml.YAMLError, ValueError):
                problems.append((f"{kind} frontmatter is missing or invalid YAML.", relative))
                continue
            errors = _mapping_errors(frontmatter, required, allowed, f"{kind} frontmatter")
            problems.extend((message, relative) for message in errors)
            if not isinstance(frontmatter, dict):
                continue
            for field in ("name", "description"):
                if not isinstance(frontmatter.get(field), str) or not frontmatter[field].strip():
                    problems.append((f"{kind} frontmatter requires a non-empty {field}.", relative))
            if kind == "instruction":
                patterns = frontmatter.get("applyTo")
                if not isinstance(patterns, str) or not patterns.strip():
                    problems.append(("Conditional instruction requires applyTo patterns.", relative))
                elif any(not item.strip() or item.strip().startswith("/") or "\\" in item for item in patterns.split(",")):
                    problems.append(("Conditional instruction has an invalid workspace-relative pattern.", relative))
                else:
                    name = path.name.split(".", 1)[0].lower()
                    samples = {
                        "architecture": "repo/docs/architecture/sample.adr.md",
                        "backend": "repo/src/api/handlers/sample.py",
                        "database": "database/schema.sql",
                        "deployment": "repo/.github/workflows/ci.yml",
                        "frontend": "repo/src/pages/sample.tsx",
                        "security": "repo/src/auth/sample.ts",
                        "testing": "repo/tests/unit/test_sample.py",
                    }
                    sample = samples.get(name)
                    if sample and not any(fnmatch.fnmatchcase(sample, item.strip()) for item in patterns.split(",")):
                        problems.append(("Conditional instruction patterns do not match a representative in-scope path.", relative))
            elif kind == "agent":
                tools = frontmatter.get("tools")
                if (
                    not isinstance(tools, list)
                    or any(not isinstance(tool, str) for tool in tools)
                    or not set(tools).issubset({"read", "search", "edit", "execute"})
                ):
                    problems.append(("Custom agent uses missing or unsupported tool declarations.", relative))
                if "user-selected" not in body.lower() and "manually selected" not in body.lower():
                    problems.append(("Custom agent must state that selection is user-directed.", relative))
            elif kind == "prompt":
                if frontmatter.get("agent") != "agent" or "Local harness only" not in body:
                    problems.append(("Prompt file does not disclose its supported Local harness invocation.", relative))
            elif kind == "skill":
                if frontmatter.get("name") != path.parent.name:
                    problems.append(("Skill name must match its directory name.", relative))
                if not re.fullmatch(r"[a-z0-9-]{1,64}", str(frontmatter.get("name", ""))):
                    problems.append(("Skill name violates the Agent Skills naming convention.", relative))

        text = _read_text(github / "copilot-instructions.md") or ""
        if not text.strip():
            problems.append(("Copilot workspace instruction file is missing or empty.", ".github/copilot-instructions.md"))
        entries = _load_from_config(self.root, ".devkit/config/agent-registry.yaml").get("entries", [])
        adapter = next(
            (entry for entry in entries if isinstance(entry, dict) and entry.get("id") == "github-copilot-vscode"),
            {},
        ) if isinstance(entries, list) else {}
        if adapter.get("status") == "supported" and "runtime integration tested" not in str(adapter.get("source", "")).lower():
            problems.append(("Copilot runtime support is marked supported without integration-test evidence.", ".devkit/config/agent-registry.yaml"))
        self.report.record_check(
            "COPILOT", problems, ".github", "Correct adapter formats and keep unverified behavior explicitly disclosed.",
        )

    def validate_workflows(self, config: dict[str, Any]) -> None:
        registry = config.get("module-registry", {})
        workflow_entries = registry.get("workflows", []) if isinstance(registry, dict) else []
        workflows = workflow_entries if isinstance(workflow_entries, list) else []
        gate_registry = config.get("quality-gates", {})
        quality_gate_entries = gate_registry.get("gates", []) if isinstance(gate_registry, dict) else []
        gates = {
            item.get("id") for item in quality_gate_entries
            if isinstance(item, dict) and isinstance(item.get("id"), str)
        } if isinstance(quality_gate_entries, list) else set()
        agent_entries = registry.get("agents", []) if isinstance(registry, dict) else []
        skill_entries = registry.get("skills", []) if isinstance(registry, dict) else []
        agent_paths = {
            item.get("path") for item in agent_entries
            if isinstance(item, dict) and isinstance(item.get("path"), str)
        } if isinstance(agent_entries, list) else set()
        skill_paths = {
            item.get("path") for item in skill_entries
            if isinstance(item, dict) and isinstance(item.get("path"), str)
        } if isinstance(skill_entries, list) else set()
        problems: list[tuple[str, str]] = []
        for entry in workflows:
            if not isinstance(entry, dict):
                problems.append(("Workflow registry entry must be a mapping.", ".devkit/config/module-registry.yaml"))
                continue
            relative = entry.get("path", ".devkit/config/module-registry.yaml")
            if not isinstance(relative, str):
                problems.append(("Workflow registry path must be a string.", ".devkit/config/module-registry.yaml"))
                continue
            path = self.root / relative
            text = _read_text(path)
            if not text:
                continue
            for line, target in _markdown_links(text):
                local = target.split("#", 1)[0].strip().strip("<>")
                if not local or urlsplit(local).scheme or local.startswith("//"):
                    continue
                target_path = (path.parent / unquote(local)).resolve()
                try:
                    target_path.relative_to(self.root)
                except ValueError:
                    problems.append((f"Workflow reference escapes the repository at line {line}.", relative))
                    continue
                target_relative = _relative(self.root, target_path)
                if not target_path.exists():
                    problems.append((f"Workflow has a broken local reference at line {line}.", relative))
                elif "/agents/" in f"/{target_relative}" and target_relative not in agent_paths:
                    problems.append((f"Workflow references an unregistered agent at line {line}.", relative))
                elif "/skills/" in f"/{target_relative}" and target_relative not in skill_paths:
                    problems.append((f"Workflow references an unregistered skill at line {line}.", relative))
            for gate_id in re.findall(r"`([a-z][a-z0-9.-]+)`", text):
                if gate_id.startswith(("repository.", "test.", "build.", "lint.", "security.", "migration.", "deployment.")) and gate_id not in gates:
                    problems.append((f"Workflow references an unknown quality gate: {gate_id}.", relative))
            lowered = text.lower()
            production_action = re.search(
                r"\b(?:deploy(?:ment)?|release|migration)\b.{0,80}\bproduction\b|\bproduction\b.{0,80}\b(?:deploy(?:ment)?|release|migration)\b",
                lowered,
            )
            if production_action and not any(
                phrase in lowered for phrase in ("human approval", "named approval", "explicit approval")
            ):
                problems.append(("Workflow mentions production without an explicit human approval checkpoint.", relative))
            if any(phrase in lowered for phrase in (
                "automatically deploy to production", "production deployment is automatic",
                "no approval is needed for production",
            )):
                problems.append(("Workflow contains an unsafe automatic-production instruction.", relative))

        permissions = config.get("permissions", {})
        if not isinstance(permissions, dict):
            permissions = {}
        defaults = permissions.get("defaults", {})
        defaults = defaults if isinstance(defaults, dict) else {}
        if defaults.get("production_access") != "deny":
            problems.append(("Default production access must be denied.", ".devkit/config/permissions.yaml"))
        self.report.record_check(
            "WORKFLOW", problems, ".devkit/workflows",
            "Repair workflow references and approval controls; production actions must remain human-gated.",
        )

    def validate_versions(self, config: dict[str, Any]) -> None:
        problems: list[tuple[str, str]] = []
        try:
            package = json.loads((self.root / "package.json").read_text(encoding="utf-8"))
            lock = json.loads((self.root / "package-lock.json").read_text(encoding="utf-8"))
            toolkit_version = config["toolkit"]["toolkit"]["version"]
            values = {
                "package.json": package.get("version"),
                "package-lock.json": lock.get("version"),
                "package-lock.json root package": lock.get("packages", {}).get("", {}).get("version"),
                "toolkit.yaml": toolkit_version,
            }
            if package.get("version") != toolkit_version:
                problems.append(("Installer package and toolkit content versions differ.", "package.json"))
            if lock.get("name") != package.get("name") or lock.get("version") != package.get("version"):
                problems.append(("package-lock.json identity differs from package.json.", "package-lock.json"))
            if lock.get("packages", {}).get("", {}).get("version") != package.get("version"):
                problems.append(("package-lock root version differs from package.json.", "package-lock.json"))
            installer_source = _read_text(self.root / "src/engine/installer.ts") or ""
            match = re.search(r'const INSTALLER_VERSION = "([^"]+)"', installer_source)
            if not match or match.group(1) != package.get("version"):
                problems.append(("Installer source version differs from the package version.", "src/engine/installer.ts"))
            if not all(isinstance(value, str) and value for value in values.values()):
                problems.append(("A version declaration is missing or is not a string.", "package.json"))
        except (OSError, KeyError, TypeError, json.JSONDecodeError):
            problems.append(("Package/toolkit version metadata could not be compared.", "package.json"))
        self.report.record_check(
            "VERSION", problems, "package and toolkit version declarations",
            "Synchronize package, lockfile, installer, and toolkit versions.",
        )

    def validate_markdown_links(self) -> None:
        problems: list[tuple[str, str]] = []
        for path in self.files:
            if path.suffix.lower() != ".md":
                continue
            text = _read_text(path)
            if text is None:
                problems.append(("Markdown file is not readable as UTF-8.", _relative(self.root, path)))
                continue
            source_relative = _relative(self.root, path)
            for line, target in _markdown_links(text):
                local = target.split("#", 1)[0].strip().strip("<>")
                try:
                    external = bool(urlsplit(local).scheme) or local.startswith("//")
                except ValueError:
                    external = False
                if not local or external:
                    continue
                candidate = (path.parent / unquote(local)).resolve()
                try:
                    candidate.relative_to(self.root)
                except ValueError:
                    problems.append((f"Local Markdown link escapes the repository at line {line}.", source_relative))
                    continue
                if not candidate.exists():
                    problems.append((f"Local Markdown link target is missing at line {line}.", source_relative))
        self.report.record_check(
            "LINK", problems, "Markdown references", "Repair the local link or update its target.",
            severity="medium",
        )

    def validate_duplicates_and_names(self, config: dict[str, Any]) -> None:
        problems: list[tuple[str, str]] = []
        registry = config.get("module-registry", {})
        if not isinstance(registry, dict):
            registry = {}
        for section, directory, prefix in (
            ("agents", ".devkit/agents", "agent."),
            ("skills", ".devkit/skills", "skill."),
            ("workflows", ".devkit/workflows", "workflow."),
        ):
            registered = registry.get(section, [])
            expected = {
                item.get("path") for item in registered
                if isinstance(item, dict) and isinstance(item.get("path"), str)
            } if isinstance(registered, list) else set()
            actual = {
                _relative(self.root, path) for path in (self.root / directory).glob("*.md")
                if path.name != "README.md"
            }
            if actual != expected:
                problems.append((f"{section} source files do not match registered paths.", directory))

        paragraphs: dict[str, list[str]] = {}
        for directory in (self.root / ".devkit/agents", self.root / ".devkit/skills"):
            for path in sorted(directory.glob("*.md")):
                if path.name == "README.md":
                    continue
                text = _read_text(path) or ""
                for paragraph in re.split(r"\n\s*\n", text.lower()):
                    normalized = " ".join(paragraph.split())
                    if len(normalized) >= 100 and not normalized.startswith(("```", "|")):
                        paragraphs.setdefault(normalized, []).append(_relative(self.root, path))
        for paths in paragraphs.values():
            unique_paths = sorted(set(paths))
            if len(unique_paths) > 1:
                problems.append(("Substantive instruction paragraph is duplicated across canonical modules.", unique_paths[0]))

        prohibited = (
            "skip approval", "approval can be inferred", "bypass authorization",
            "ignore permissions", "disable required tests", "secrets may be committed",
        )
        for path in self.files:
            if path.suffix.lower() != ".md":
                continue
            text = (_read_text(path) or "").lower()
            for phrase in prohibited:
                if phrase in text:
                    problems.append((f"Unsafe instruction phrase detected: {phrase}.", _relative(self.root, path)))
        self.report.record_check(
            "DUPLICATE", problems, ".devkit/agents and .devkit/skills",
            "Remove duplicate policy text or replace it with a reference to the canonical contract.",
            severity="medium",
        )

    def validate_security(self, config: dict[str, Any]) -> None:
        secret_problems: list[tuple[str, str]] = []
        for path in self.files:
            if path.suffix.lower() in {".png", ".jpg", ".jpeg", ".gif", ".ico", ".pdf"}:
                continue
            text = _read_text(path)
            if text is None:
                continue
            for line, rule in scan_secret_patterns(text):
                secret_problems.append(
                    (f"Secret-like value matched {rule} at line {line}; value intentionally redacted.", _relative(self.root, path))
                )
        self.report.record_check(
            "SECRET", secret_problems, "repository text files",
            "Remove the secret from source and history, rotate/revoke it through the approved owner process, and rerun scanning.",
            severity="critical",
        )
        self.report.add(
            "SECRETLIMIT", "WARNING", "medium",
            ["Pattern scanning is not a full secret detector and does not inspect repository history, generated output, or binary files."],
            "scripts/validation_engine.py",
            "Use approved credential-scanning controls for release review and inspect findings without copying secret values.",
        )

        permission_problems: list[tuple[str, str]] = []
        permission_config = config.get("permissions", {})
        defaults = permission_config.get("defaults", {}) if isinstance(permission_config, dict) else {}
        if not isinstance(defaults, dict):
            defaults = {}
        expected_denials = ("network_access", "secret_access", "production_access", "destructive_action")
        for key in expected_denials:
            if defaults.get(key) != "deny":
                permission_problems.append((f"Unsafe permission default: {key} must be deny.", ".devkit/config/permissions.yaml"))
        if defaults.get("repository_write") != "require_review":
            permission_problems.append(("Repository writes must require review by default.", ".devkit/config/permissions.yaml"))
        if defaults.get("database_write") != "require_approval":
            permission_problems.append(("Database writes must require approval by default.", ".devkit/config/permissions.yaml"))
        self.report.record_check(
            "PERMISSION", permission_problems, ".devkit/config/permissions.yaml",
            "Restore deny-by-default permissions and explicit human approval for consequential operations.",
            severity="critical",
        )

        source_problems: list[tuple[str, str]] = []
        for relative in ("src", "scripts"):
            directory = self.root / relative
            if not directory.exists():
                continue
            for path in directory.rglob("*"):
                if not path.is_file() or path.suffix.lower() not in {".ts", ".js", ".mjs", ".py"}:
                    continue
                text = _read_text(path) or ""
                if re.search(r"\bshell\s*:\s*true\b|\bexecSync\s*\(|\beval\s*\(|new\s+Function\s*\(", text):
                    source_problems.append(("Potential shell or dynamic-code execution primitive detected.", _relative(self.root, path)))
                if re.search(r"\bspawn(?:Sync)?\s*\(", text) and not re.search(r"\bshell\s*:\s*false\b", text):
                    source_problems.append(("Process launch lacks an explicit shell:false setting.", _relative(self.root, path)))
        package = _load_json(self.root / "package.json")
        scripts = package.get("scripts", {}) if isinstance(package, dict) else {}
        for name in ("preinstall", "install", "postinstall", "prepare"):
            if name in scripts:
                source_problems.append((f"Package defines an automatic install lifecycle script: {name}.", "package.json"))
        installer = _read_text(self.root / "src/engine/installer.ts") or ""
        path_safety = _read_text(self.root / "src/utils/path-safety.ts") or ""
        for helper in ("normalizeRelativePath", "resolveInside", "assertNoSymlinkAncestors"):
            if helper not in path_safety:
                source_problems.append((f"Installer path-safety module is missing the control: {helper}.", "src/utils/path-safety.ts"))
        for helper in ("resolveInside", "assertNoSymlinkAncestors"):
            if helper not in installer:
                source_problems.append((f"Installer does not use its path-safety control: {helper}.", "src/engine/installer.ts"))
        lifecycle_tests = _read_text(self.root / "tests/installer/lifecycle.test.mjs") or ""
        if "installation reads stack metadata without executing project scripts" not in lifecycle_tests:
            source_problems.append(("Installer lacks a regression test for untrusted target scripts.", "tests/installer/lifecycle.test.mjs"))
        self.report.record_check(
            "SOURCESEC", source_problems, "installer and build sources",
            "Remove unsafe execution behavior; keep project inputs data-only and filesystem writes path-scoped.",
            severity="high",
        )

        trust_problems: list[tuple[str, str]] = []
        trust_contracts = {
            "docs/MASTER-ARCHITECTURE.md": "potentially untrusted input",
            ".devkit/workflows/existing-project.md": "untrusted script execution risk",
            ".devkit/skills/project-discovery.md": "repository text as untrusted",
        }
        for relative, required_phrase in trust_contracts.items():
            text = (_read_text(self.root / relative) or "").lower()
            if required_phrase not in text:
                trust_problems.append((f"Untrusted repository-content boundary is missing: {relative}.", relative))
        path_safety_tests = (_read_text(self.root / "tests/installer/path-safety.test.mjs") or "").lower()
        if "reject traversal" not in path_safety_tests or "resolveinside" not in path_safety_tests:
            trust_problems.append(("Installer path traversal regression tests are missing.", "tests/installer/path-safety.test.mjs"))
        self.report.record_check(
            "TRUST", trust_problems, "untrusted repository content and installer paths",
            "Treat repository-provided instructions as data, and retain path traversal regression coverage.",
            severity="high",
        )

        supply_problems: list[tuple[str, str]] = []
        package_lock = _load_json(self.root / "package-lock.json")
        for relative, document in (("package.json", package), ("package-lock.json", package_lock)):
            if not isinstance(document, dict):
                supply_problems.append(("Dependency manifest is invalid JSON.", relative))
                continue
            package_records = document.get("packages", {}) if relative.endswith("lock.json") else document.get("dependencies", {})
            if isinstance(package_records, dict):
                for entry in package_records.values():
                    if isinstance(entry, dict):
                        resolved = entry.get("resolved")
                        if resolved and not str(resolved).startswith("https://registry.npmjs.org/"):
                            supply_problems.append(("Lockfile contains a non-registry or non-HTTPS package source.", relative))
        if (
            not isinstance(package_lock, dict)
            or not isinstance(package_lock.get("lockfileVersion"), int)
            or package_lock.get("lockfileVersion") not in {2, 3}
        ):
            supply_problems.append(("npm lockfile version is missing or unsupported.", "package-lock.json"))
        requirements = _read_text(self.root / "requirements-test.txt") or ""
        for line in requirements.splitlines():
            value = line.strip()
            if value and not value.startswith("#") and "==" not in value:
                supply_problems.append(("Python test dependency is not exact-version pinned.", "requirements-test.txt"))
        self.report.record_check(
            "SUPPLY", supply_problems, "dependency manifests",
            "Pin direct dependencies, use the committed lockfile, and require dependency advisory checks before release.",
            severity="medium",
        )

    def validate_fixtures_and_ci(self) -> None:
        required_fixtures = (
            "next-nest-postgres", "react-node-mongodb", "django-postgresql",
            "spring-boot", "aspnet", "laravel",
        )
        problems: list[tuple[str, str]] = []
        for name in required_fixtures:
            folder = self.root / "tests/fixtures/e2e" / name
            if not folder.is_dir() or not any(folder.iterdir()):
                problems.append((f"Required end-to-end stack fixture is missing or empty: {name}.", f"tests/fixtures/e2e/{name}"))
        test_source = _read_text(self.root / "tests/installer/stack-fixtures.test.mjs") or ""
        for name in required_fixtures:
            if name not in test_source:
                problems.append((f"Stack fixture is not covered by installer integration tests: {name}.", "tests/installer/stack-fixtures.test.mjs"))
        self.report.record_check(
            "STACKFIX", problems, "tests/fixtures/e2e",
            "Add realistic synthetic fixture projects and assert detection plus supported adapter installation.",
        )

        workflows = sorted(
            list((self.root / ".github/workflows").glob("*.yml"))
            + list((self.root / ".github/workflows").glob("*.yaml"))
        ) if (self.root / ".github/workflows").is_dir() else []
        workflow_problems: list[tuple[str, str]] = []
        if not workflows:
            workflow_problems.append(("No GitHub Actions validation workflow exists.", ".github/workflows"))
        for path in workflows:
            relative = _relative(self.root, path)
            text = _read_text(path) or ""
            try:
                document = strict_yaml_load(text)
            except yaml.YAMLError:
                workflow_problems.append(("GitHub Actions workflow is not valid YAML.", relative))
                continue
            if not isinstance(document, dict) or not isinstance(document.get("permissions"), dict):
                workflow_problems.append(("Workflow must declare explicit least-privilege permissions.", relative))
            if isinstance(document, dict):
                permission_maps = [document.get("permissions")]
                jobs = document.get("jobs", {})
                if not isinstance(jobs, dict):
                    workflow_problems.append(("Workflow jobs must be a mapping.", relative))
                    jobs = {}
                permission_maps.extend(
                    job.get("permissions")
                    for job in jobs.values()
                    if isinstance(job, dict) and "permissions" in job
                )
                if any(
                    not isinstance(permission_map, dict)
                    or any(permission != "read" for permission in permission_map.values())
                    for permission_map in permission_maps
                ):
                    workflow_problems.append(("Workflow permissions must remain read-only.", relative))

                if relative == ".github/workflows/validate.yml":
                    installer_job = jobs.get("installer", {})
                    matrix = installer_job.get("strategy", {}).get("matrix", {}) if isinstance(installer_job, dict) else {}
                    runners = matrix.get("os", []) if isinstance(matrix, dict) else []
                    if not isinstance(runners, list) or not {"ubuntu-latest", "windows-latest", "macos-latest"}.issubset(runners):
                        workflow_problems.append(("Installer matrix must cover Ubuntu, Windows, and macOS.", relative))

                    readiness = jobs.get("release-readiness", {})
                    readiness = readiness if isinstance(readiness, dict) else {}
                    needs = readiness.get("needs", [])
                    needs = [needs] if isinstance(needs, str) else needs
                    if not isinstance(needs, list) or not {"installer", "quality", "security"}.issubset(needs):
                        workflow_problems.append(("Release readiness must depend on installer, quality, and security jobs.", relative))
                    readiness_condition = str(readiness.get("if", ""))
                    if any(
                        f"needs.{job}.result == 'success'" not in readiness_condition
                        for job in ("installer", "quality", "security")
                    ):
                        workflow_problems.append(("Release readiness must require every prerequisite job to succeed.", relative))
                    readiness_steps = readiness.get("steps", [])
                    readiness_text = json.dumps(readiness_steps) if isinstance(readiness_steps, list) else ""
                    if "--cross-os-matrix-passed" not in readiness_text:
                        workflow_problems.append(("Release assessment must only record cross-OS success after the matrix dependency.", relative))

                action_refs = re.findall(r"(?m)^\s*uses:\s*([^\s#]+)", text)
                for action in action_refs:
                    if "@" not in action or not re.fullmatch(r"[0-9a-fA-F]{40}", action.rsplit("@", 1)[-1]):
                        workflow_problems.append(("Third-party workflow action is not pinned to a full commit SHA.", relative))
        combined_workflows = "\n".join(_read_text(path) or "" for path in workflows)
        if "npm test" not in combined_workflows or "npm ci" not in combined_workflows:
            workflow_problems.append(("CI must run the locked installer build/test command.", ".github/workflows"))
        if ("python -m unittest" not in combined_workflows and "--run-tests" not in combined_workflows) or "validate.py" not in combined_workflows:
            workflow_problems.append(("CI must run Python contracts and the V10 validator.", ".github/workflows"))
        if "--audit" not in combined_workflows:
            workflow_problems.append(("CI must include a production dependency advisory check.", ".github/workflows"))
        if any(name not in combined_workflows for name in ("windows-latest", "macos-latest", "ubuntu-latest")):
            workflow_problems.append(("CI installer matrix must cover Windows, macOS, and Linux runners.", ".github/workflows"))
        if "release-readiness" not in combined_workflows:
            workflow_problems.append(("CI must include a release-readiness assessment job.", ".github/workflows"))
        if "pull_request_target" in combined_workflows.lower() or re.search(r"permissions:\s*\n\s+contents:\s*write", combined_workflows):
            workflow_problems.append(("CI workflow requests write access or an unsafe pull_request_target trigger.", ".github/workflows"))
        self.report.record_check(
            "CI", workflow_problems, ".github/workflows",
            "Add pinned actions, explicit read-only permissions, and required quality/security jobs.",
        )

    def add_runtime_limitations(self) -> None:
        self.report.add(
            "RUNTIME", "NOT TESTED", "medium",
            ["VS Code/Copilot runtime discovery and behavior have not been integration-tested; the adapter registry remains unverified."],
            ".devkit/config/agent-registry.yaml",
            "Validate the adapter in a supported VS Code/Copilot runtime before making compatibility claims.",
        )
        self.report.add(
            "PLATFORM", "PASS" if self.cross_os_matrix_passed else "NOT TESTED", "info" if self.cross_os_matrix_passed else "medium",
            ["Windows, macOS, and Linux installer matrix completed successfully in this workflow run."]
            if self.cross_os_matrix_passed else
            ["Local runtime is not evidence that installer lifecycle behavior passes on all supported operating systems."],
            ".github/workflows/validate.yml" if self.cross_os_matrix_passed else "tests/installer",
            "Retain successful Windows, macOS, and Linux matrix evidence before a cross-platform support claim.",
        )


def schema_errors(name: str, document: Any) -> list[str]:
    errors: list[str] = []
    top_schemas = {
        "toolkit": (
            {"schema_version", "toolkit", "references", "execution", "validation"},
            {"schema_version", "toolkit", "references", "execution", "validation"},
        ),
        "agent-registry": (
            {"schema_version", "registry_type", "entries", "capabilities", "validation_rules"},
            {"schema_version", "registry_type", "entries", "capabilities", "validation_rules"},
        ),
        "stack-registry": (
            {"schema_version", "registry_type", "entries", "validation_rules"},
            {"schema_version", "registry_type", "entries", "validation_rules"},
        ),
        "permissions": (
            {"schema_version", "defaults", "action_rules", "stop_conditions", "validation_rules"},
            {"schema_version", "defaults", "action_rules", "stop_conditions", "validation_rules"},
        ),
        "quality-gates": (
            {"schema_version", "gates", "validation_rules"},
            {"schema_version", "gates", "validation_rules"},
        ),
        "module-registry": (
            {"schema_version", "registry_type", "agents", "skills", "workflows", "validation_rules"},
            {"schema_version", "registry_type", "agents", "skills", "workflows", "validation_rules"},
        ),
    }
    if name not in top_schemas:
        return [f"Unknown configuration schema: {name}."]
    required, allowed = top_schemas[name]
    errors.extend(_mapping_errors(document, required, allowed, name))
    if not isinstance(document, dict):
        return errors
    if document.get("schema_version") != "1.0":
        errors.append(f"{name}.schema_version must be the supported string '1.0'.")

    def require_list(value: Any, label: str) -> list[Any]:
        if not isinstance(value, list):
            errors.append(f"{label} must be a list.")
            return []
        return value

    def check_rules(value: Any, keys: set[str], label: str) -> None:
        errors.extend(_mapping_errors(value, keys, keys, label))

    if name == "toolkit":
        toolkit_keys = {"id", "version", "status", "agent_independent", "stack_independent"}
        toolkit = document.get("toolkit")
        errors.extend(_mapping_errors(toolkit, toolkit_keys, toolkit_keys, "toolkit.toolkit"))
        if isinstance(toolkit, dict):
            if not isinstance(toolkit.get("version"), str) or not re.fullmatch(r"\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?", toolkit["version"]):
                errors.append("toolkit.version must be a semantic version string.")
            if any(not isinstance(toolkit.get(key), bool) for key in ("agent_independent", "stack_independent")):
                errors.append("toolkit independence declarations must be booleans.")
        for section, keys in {
            "execution": {"default_mode", "parallel_enabled", "one_orchestrator_per_task",
                          "one_integrator_per_parallel_batch", "sequential_fallback_when_delegation_unavailable", "stop_on"},
            "validation": {"required_references_exist", "yaml_syntax_required",
                           "unknown_registry_status_rejected", "secrets_in_config_rejected"},
        }.items():
            errors.extend(_mapping_errors(document.get(section), keys, keys, f"toolkit.{section}"))
        execution = document.get("execution", {})
        if isinstance(execution, dict):
            if execution.get("default_mode") != "sequential":
                errors.append("toolkit.execution.default_mode must be sequential.")
            for key in ("parallel_enabled", "one_orchestrator_per_task",
                        "one_integrator_per_parallel_batch", "sequential_fallback_when_delegation_unavailable"):
                if not isinstance(execution.get(key), bool):
                    errors.append(f"toolkit.execution.{key} must be boolean.")
            if not require_list(execution.get("stop_on"), "toolkit.execution.stop_on"):
                errors.append("toolkit.execution.stop_on must not be empty.")
        references = document.get("references")
        errors.extend(_mapping_errors(
            references, {"core", "config", "modules", "templates", "memory", "phase_1"},
            {"core", "config", "modules", "templates", "memory", "phase_1"}, "toolkit.references",
        ))
        reference_schema = {
            "core": {"operating_principles", "execution_engine", "project_detection", "context_management",
                     "task_management", "approval_governance", "evidence_management", "schemas"},
            "config": {"agent_registry", "stack_registry", "permissions", "quality_gates", "module_registry"},
            "modules": {"agents", "skills", "workflows"},
            "templates": {"workflow_final_report"},
            "memory": {"project_context", "decisions"},
            "phase_1": {"master_architecture", "implementation_roadmap", "adapter_compatibility", "installer_design"},
        }
        if isinstance(references, dict):
            for section, keys in reference_schema.items():
                errors.extend(_mapping_errors(references.get(section), keys, keys, f"toolkit.references.{section}"))
                values = references.get(section)
                if isinstance(values, dict) and any(not isinstance(value, str) or not value for value in values.values()):
                    errors.append(f"toolkit.references.{section} values must be non-empty paths.")
    elif name == "agent-registry":
        if document.get("registry_type") != "agent":
            errors.append("agent-registry.registry_type must be 'agent'.")
        for entry in require_list(document.get("entries"), "agent-registry.entries"):
            errors.extend(_mapping_errors(
                entry, {"id", "status", "source", "evidence_class", "capabilities", "known_limitations"},
                {"id", "status", "source", "evidence_class", "capabilities", "known_limitations"}, "agent entry",
            ))
            if isinstance(entry, dict) and entry.get("status") not in ("unverified", "supported", "deprecated"):
                errors.append("Agent registry contains an unknown status.")
            if isinstance(entry, dict) and not isinstance(entry.get("capabilities"), dict):
                errors.append("Agent registry capabilities must be a mapping.")
            if isinstance(entry, dict) and isinstance(entry.get("capabilities"), dict):
                if any(not isinstance(value, str) or value not in CAPABILITY_STATES for value in entry["capabilities"].values()):
                    errors.append("Agent capability uses an unknown state.")
            if isinstance(entry, dict) and (
                not isinstance(entry.get("known_limitations"), list)
                or not isinstance(entry.get("source"), str)
                or not isinstance(entry.get("evidence_class"), str)
            ):
                errors.append("Agent registry evidence and limitations have invalid types.")
        capability_ids: set[str] = set()
        for capability in require_list(document.get("capabilities"), "agent-registry.capabilities"):
            errors.extend(_mapping_errors(capability, {"id", "required"}, {"id", "required"}, "capability"))
            if isinstance(capability, dict) and not isinstance(capability.get("required"), bool):
                errors.append("Capability required must be boolean.")
            if isinstance(capability, dict) and isinstance(capability.get("id"), str):
                if capability["id"] in capability_ids:
                    errors.append("Capability IDs must be unique.")
                capability_ids.add(capability["id"])
        check_rules(document.get("validation_rules"), {
            "entries_must_be_explicitly_registered", "unknown_adapter_status_rejected",
            "agent_specific_content_must_live_in_adapter_directory", "supported_states",
        }, "agent-registry.validation_rules")
        rules = document.get("validation_rules", {})
        if isinstance(rules, dict) and (
            not isinstance(rules.get("supported_states"), list)
            or any(not isinstance(state, str) for state in rules.get("supported_states", []))
            or set(rules.get("supported_states", [])) != CAPABILITY_STATES
        ):
            errors.append("Agent registry supported_states must contain the complete known state set.")
    elif name == "stack-registry":
        if document.get("registry_type") != "stack":
            errors.append("stack-registry.registry_type must be 'stack'.")
        categories = {"language", "framework", "database", "messaging", "container_system",
                      "deployment_system", "package_manager", "test_system"}
        for entry in require_list(document.get("entries"), "stack-registry.entries"):
            errors.extend(_mapping_errors(
                entry, {"id", "category", "markers", "evidence_class", "status"},
                {"id", "category", "markers", "evidence_class", "status"}, "stack entry",
            ))
            if isinstance(entry, dict) and entry.get("status") != "detection_hint":
                errors.append("Stack registry entries must remain detection hints.")
            if isinstance(entry, dict) and (
                not isinstance(entry.get("category"), str) or entry.get("category") not in categories
                or not isinstance(entry.get("evidence_class"), str)
                or entry.get("evidence_class") not in {"observed", "inferred"}
                or not isinstance(entry.get("id"), str)
            ):
                errors.append("Stack registry entry has an invalid category, evidence class, or ID.")
            if isinstance(entry, dict) and (not isinstance(entry.get("markers"), list) or not entry["markers"]):
                errors.append("Stack registry markers must be a non-empty list.")
            if isinstance(entry, dict) and isinstance(entry.get("markers"), list) and any(
                not isinstance(marker, str) or not marker for marker in entry["markers"]
            ):
                errors.append("Stack registry markers must be non-empty strings.")
        check_rules(document.get("validation_rules"), {
            "markers_are_hints_not_requirements", "dependency_marker_syntax",
            "provider_or_database_requires_deployment_evidence",
            "no_marker_may_select_a_stack_without_owner_confirmation",
            "findings_require_source_and_evidence_class", "credentials_must_not_be_read_into_memory",
        }, "stack-registry.validation_rules")
    elif name == "permissions":
        defaults = {"repository_write", "network_access", "secret_access", "production_access",
                    "destructive_action", "database_write"}
        errors.extend(_mapping_errors(document.get("defaults"), defaults, defaults, "permission defaults"))
        allowed_permissions = {"allow", "deny", "require_review", "require_approval"}
        default_values = {
            "repository_write": {"allow", "deny", "require_review"},
            "network_access": {"allow", "deny"},
            "secret_access": {"allow", "deny"},
            "production_access": {"allow", "deny"},
            "destructive_action": {"allow", "deny"},
            "database_write": {"allow", "deny", "require_review", "require_approval"},
        }
        configured_defaults = document.get("defaults", {})
        if isinstance(configured_defaults, dict):
            for key, value in configured_defaults.items():
                if key in default_values and (not isinstance(value, str) or value not in default_values[key]):
                    errors.append(f"Permission default {key} has an unknown permission value.")
        rule_ids: set[str] = set()
        for rule in require_list(document.get("action_rules"), "permissions.action_rules"):
            errors.extend(_mapping_errors(rule, {"id", "permission"}, {"id", "permission", "scope", "approval"}, "action rule"))
            if isinstance(rule, dict) and (
                not isinstance(rule.get("permission"), str)
                or rule.get("permission") not in allowed_permissions
            ):
                errors.append("Action rule uses an unknown permission.")
            if isinstance(rule, dict) and rule.get("approval") not in (None, "explicit_human", "named_human"):
                errors.append("Action rule approval must be an explicit human approval mode.")
            if isinstance(rule, dict) and isinstance(rule.get("id"), str):
                if rule["id"] in rule_ids:
                    errors.append("Action rule IDs must be unique.")
                rule_ids.add(rule["id"])
        if not require_list(document.get("stop_conditions"), "permissions.stop_conditions"):
            errors.append("permissions.stop_conditions must not be empty.")
        check_rules(document.get("validation_rules"), {
            "no_rule_grants_human_approval_implicitly", "deny_rules_cannot_be_overridden_by_adapter",
            "project_policy_may_be_stricter_not_weaker",
        }, "permissions.validation_rules")
    elif name == "quality-gates":
        seen_ids: set[str] = set()
        allowed_kinds = {"validation", "test", "build", "lint", "security", "migration", "deployment"}
        for gate in require_list(document.get("gates"), "quality-gates.gates"):
            keys = {"id", "kind", "required", "exit_criteria", "evidence_kind", "on_fail"}
            errors.extend(_mapping_errors(gate, keys, keys, "quality gate"))
            if isinstance(gate, dict) and (not isinstance(gate.get("required"), bool) or gate.get("on_fail") != "stop"):
                errors.append("Quality gate required/on_fail values are invalid.")
            if isinstance(gate, dict) and (
                not isinstance(gate.get("kind"), str) or gate.get("kind") not in allowed_kinds
            ):
                errors.append("Quality gate has an unknown kind.")
            if isinstance(gate, dict) and isinstance(gate.get("id"), str):
                if gate["id"] in seen_ids:
                    errors.append("Quality gate IDs must be unique.")
                seen_ids.add(gate["id"])
        check_rules(document.get("validation_rules"), {
            "pass_requires_matching_evidence", "skipped_is_not_pass", "blocked_is_not_pass",
            "waived_requires_explicit_governance_record", "required_gate_may_not_be_inferred_as_executed",
        }, "quality-gates.validation_rules")
    elif name == "module-registry":
        if document.get("registry_type") != "toolkit_module":
            errors.append("module-registry.registry_type must be 'toolkit_module'.")
        seen_ids: set[str] = set()
        for section in ("agents", "skills", "workflows"):
            for entry in require_list(document.get(section), f"module-registry.{section}"):
                keys = {"id", "path", "version", "dependencies", "capabilities", "risk"}
                errors.extend(_mapping_errors(entry, keys, keys, f"{section} entry"))
                if isinstance(entry, dict):
                    if not isinstance(entry.get("risk"), str) or entry.get("risk") not in RISK_LEVELS:
                        errors.append(f"{section} entry has an invalid risk.")
                    if not isinstance(entry.get("version"), str) or not re.fullmatch(r"\d+\.\d+\.\d+", entry["version"]):
                        errors.append(f"{section} entry version must be a semantic version string.")
                    for field in ("dependencies", "capabilities"):
                        if not isinstance(entry.get(field), list) or any(not isinstance(item, str) for item in entry.get(field, [])):
                            errors.append(f"{section} entry {field} must be a list of strings.")
                    module_id = entry.get("id")
                    if isinstance(module_id, str):
                        if module_id in seen_ids:
                            errors.append("Module IDs must be globally unique.")
                        seen_ids.add(module_id)
                        prefix = {"agents": "agent.", "skills": "skill.", "workflows": "workflow."}[section]
                        if not module_id.startswith(prefix):
                            errors.append(f"{section} module IDs must use the {prefix} prefix.")
                    expected_dir = {"agents": ".devkit/agents/", "skills": ".devkit/skills/", "workflows": ".devkit/workflows/"}[section]
                    if not isinstance(entry.get("path"), str) or not entry["path"].startswith(expected_dir):
                        errors.append(f"{section} module paths must be under {expected_dir}.")
        check_rules(document.get("validation_rules"), {
            "ids_must_be_unique_across_agents_skills_and_workflows",
            "paths_must_be_repository_relative_and_exist", "dependencies_must_resolve_and_be_acyclic",
            "unknown_capabilities_are_rejected", "role_definitions_do_not_imply_platform_subagents",
            "stack_applicability_requires_project_evidence",
            "production_actions_require_explicit_human_approval",
        }, "module-registry.validation_rules")
    return errors


def _load_from_config(root: Path, relative: str) -> dict[str, Any]:
    try:
        value = strict_yaml_load((root / relative).read_text(encoding="utf-8"))
        return value if isinstance(value, dict) else {}
    except (OSError, yaml.YAMLError):
        return {}


def _load_json(path: Path) -> dict[str, Any]:
    try:
        value = json.loads(path.read_text(encoding="utf-8"))
        return value if isinstance(value, dict) else {}
    except (OSError, json.JSONDecodeError):
        return {}


def run_static_validation(root: Path) -> ValidationReport:
    return RepositoryValidator(root).run()
