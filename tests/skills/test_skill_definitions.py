import re
import unittest
from pathlib import Path

import yaml


ROOT = Path(__file__).resolve().parents[2]
SKILL_DIR = ROOT / ".devkit" / "skills"
REGISTRY = ROOT / ".devkit" / "config" / "module-registry.yaml"
REQUIRED_SECTIONS = (
    "Purpose",
    "Trigger conditions",
    "Required context",
    "Inputs and outputs",
    "Execution procedure",
    "Relevant tools and commands",
    "Validation and acceptance criteria",
    "Failure and stop conditions",
    "Security considerations",
    "Practical example",
    "Evaluation test cases",
)


class SkillDefinitionTests(unittest.TestCase):
    def test_all_registered_skills_have_complete_definitions(self):
        registry = yaml.safe_load(REGISTRY.read_text(encoding="utf-8"))
        skills = registry["skills"]
        self.assertEqual(27, len(skills))
        ids = [skill["id"] for skill in skills]
        self.assertEqual(len(ids), len(set(ids)))
        for skill in skills:
            path = ROOT / skill["path"]
            self.assertTrue(path.is_file(), skill["id"])
            content = path.read_text(encoding="utf-8")
            for section in REQUIRED_SECTIONS:
                self.assertIn(f"## {section}", content, f"{skill['id']}: {section}")

    def test_dependencies_and_capabilities_resolve(self):
        registry = yaml.safe_load(REGISTRY.read_text(encoding="utf-8"))
        entries = registry["agents"] + registry["skills"]
        ids = {entry["id"] for entry in entries}
        adapter = yaml.safe_load(
            (ROOT / ".devkit" / "config" / "agent-registry.yaml").read_text(encoding="utf-8")
        )
        known_capabilities = {item["id"] for item in adapter["capabilities"]}
        for entry in entries:
            self.assertTrue(entry["path"].startswith(".devkit/"))
            self.assertIn(entry["risk"], {"low", "medium", "high", "critical"})
            for dependency in entry["dependencies"]:
                self.assertIn(dependency, ids, f"{entry['id']} -> {dependency}")
            for capability in entry["capabilities"]:
                self.assertIn(capability, known_capabilities, f"{entry['id']}: {capability}")

        graph = {entry["id"]: entry["dependencies"] for entry in entries}
        visiting = set()
        visited = set()

        def visit(module_id):
            self.assertNotIn(module_id, visiting, f"dependency cycle at {module_id}")
            if module_id in visited:
                return
            visiting.add(module_id)
            for dependency in graph[module_id]:
                visit(dependency)
            visiting.remove(module_id)
            visited.add(module_id)

        for module_id in graph:
            visit(module_id)

    def test_skill_links_resolve_and_definitions_are_nonempty(self):
        definitions = [path for path in SKILL_DIR.glob("*.md") if path.name != "README.md"]
        self.assertEqual(27, len(definitions))
        for path in definitions:
            self.assertGreater(path.stat().st_size, 0, path.name)
            self.assertIn("../core/", path.read_text(encoding="utf-8"), path.name)
            for target in re.findall(r"\[[^\]]+\]\(([^)#]+)(?:#[^)]*)?\)", path.read_text(encoding="utf-8")):
                if target.startswith(("https://", "http://")):
                    continue
                self.assertTrue((path.parent / target).resolve().exists(), f"{path.name}: {target}")

    def test_requested_stack_examples_are_conditional_and_represented(self):
        text = "\n".join(
            path.read_text(encoding="utf-8").lower()
            for path in list(SKILL_DIR.glob("*.md"))
            + [ROOT / ".devkit" / "config" / "stack-registry.yaml"]
        )
        technologies = (
            "react", "next.js", "vue", "angular", "svelte",
            "node.js", "nestjs", "express", "hono",
            "python", "django", "flask", "fastapi",
            "java", "spring boot", "c#", "asp.net", "php", "laravel",
            "go", "rust", "react native", "flutter",
            "postgresql", "mysql", "mongodb", "sql server",
            "redis", "rabbitmq", "kafka", "docker", "kubernetes",
            "aws", "azure", "gcp",
        )
        for technology in technologies:
            self.assertIn(technology, text, technology)
        definitions = [path for path in SKILL_DIR.glob("*.md") if path.name != "README.md"]
        for path in definitions:
            content = path.read_text(encoding="utf-8")
            self.assertIn("## Failure and stop conditions", content, path.name)
            self.assertIn("## Security considerations", content, path.name)

    def test_examples_do_not_force_a_stack(self):
        readme = (SKILL_DIR / "README.md").read_text(encoding="utf-8").lower()
        self.assertIn("examples are conditional illustrations, not requirements", readme)
        self.assertIn("never install a stack or dependency merely to match an example", readme)

    def test_fixture_profile_is_explicitly_unconfirmed_and_stack_neutral(self):
        profile = yaml.safe_load(
            (ROOT / "tests" / "fixtures" / "polyglot-project-profile.yaml").read_text(encoding="utf-8")
        )["profile"]
        self.assertFalse(profile["owner_confirmed"])
        self.assertEqual({"build": None, "test": None, "lint": None, "deploy": None}, profile["commands"])
        names = {finding["name"] for finding in profile["findings"]}
        self.assertIn("TypeScript", names)
        self.assertIn("Python", names)
        self.assertTrue(all(finding["source"] for finding in profile["findings"]))

    def test_catalog_has_no_duplicate_or_unsafe_instruction_paragraphs(self):
        module_files = [
            path
            for folder in (ROOT / ".devkit" / "agents", SKILL_DIR)
            for path in folder.glob("*.md")
            if path.name != "README.md"
        ]
        paragraphs = {}
        prohibited = (
            "skip approval",
            "approval can be inferred",
            "bypass authorization",
            "ignore permissions",
            "disable required tests",
            "secrets may be committed",
        )
        for path in module_files:
            content = path.read_text(encoding="utf-8").lower()
            for phrase in prohibited:
                self.assertNotIn(phrase, content, f"{path.name}: {phrase}")
            for paragraph in re.split(r"\n\s*\n", content):
                normalized = " ".join(paragraph.split())
                if len(normalized) >= 100 and not normalized.startswith(("```", "|")):
                    paragraphs.setdefault(normalized, []).append(path.name)
        duplicates = {text: files for text, files in paragraphs.items() if len(files) > 1}
        self.assertFalse(duplicates, f"Repeated paragraphs found: {duplicates}")
