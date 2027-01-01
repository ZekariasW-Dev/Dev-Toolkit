import re
import unittest
from pathlib import Path

import yaml


ROOT = Path(__file__).resolve().parents[2]
GITHUB = ROOT / ".github"


def load_frontmatter(path):
    text = path.read_text(encoding="utf-8")
    if not text.startswith("---\n"):
        raise AssertionError(f"Missing YAML frontmatter: {path.relative_to(ROOT)}")
    parts = text.split("---", 2)
    if len(parts) != 3:
        raise AssertionError(f"Malformed YAML frontmatter: {path.relative_to(ROOT)}")
    return yaml.safe_load(parts[1]), parts[2]


class CopilotAdapterTests(unittest.TestCase):
    def test_instruction_frontmatter_and_conditional_patterns(self):
        instruction_dir = GITHUB / "instructions"
        paths = sorted(instruction_dir.glob("*.instructions.md"))
        self.assertEqual(7, len(paths))

        for path in paths:
            with self.subTest(path=path.name):
                frontmatter, _ = load_frontmatter(path)
                self.assertEqual(
                    {"name", "description", "applyTo"}, set(frontmatter)
                )
                self.assertTrue(frontmatter["name"])
                self.assertTrue(frontmatter["description"])
                patterns = [item.strip() for item in frontmatter["applyTo"].split(",")]
                self.assertTrue(patterns)
                self.assertTrue(all(patterns))
                self.assertTrue(
                    all(not pattern.startswith("/") and "\\" not in pattern
                        for pattern in patterns)
                )

    def test_custom_agents_use_supported_frontmatter_fields(self):
        agent_dir = GITHUB / "agents"
        paths = sorted(agent_dir.glob("*.agent.md"))
        self.assertEqual(4, len(paths))
        allowed_fields = {"name", "description", "tools"}
        allowed_tools = {"read", "search", "edit", "execute"}

        for path in paths:
            with self.subTest(path=path.name):
                frontmatter, body = load_frontmatter(path)
                self.assertTrue(set(frontmatter).issubset(allowed_fields))
                self.assertTrue(frontmatter.get("name"))
                self.assertTrue(frontmatter.get("description"))
                self.assertTrue(frontmatter.get("tools"))
                self.assertTrue(set(frontmatter["tools"]).issubset(allowed_tools))
                self.assertTrue(
                    "user-selected" in body.lower()
                    or "manually selected" in body.lower()
                )

    def test_skill_names_match_directories_and_targets_exist(self):
        skill_dirs = sorted((GITHUB / "skills").iterdir())
        self.assertEqual(7, len(skill_dirs))
        for directory in skill_dirs:
            path = directory / "SKILL.md"
            with self.subTest(path=path.relative_to(ROOT)):
                self.assertTrue(path.is_file())
                frontmatter, _ = load_frontmatter(path)
                self.assertEqual({"name", "description"}, set(frontmatter))
                self.assertEqual(directory.name, frontmatter["name"])
                self.assertRegex(frontmatter["name"], r"^[a-z0-9-]{1,64}$")
                self.assertTrue(frontmatter["description"])

    def test_prompt_frontmatter_and_workflow_references(self):
        expected_workflows = {
            "analyze-project.prompt.md": "existing-project",
            "new-project.prompt.md": "new-project",
            "new-feature.prompt.md": "new-feature",
            "fix-bug.prompt.md": "bug-fix",
            "code-review.prompt.md": "code-review",
            "security-audit.prompt.md": "security-audit",
            "deploy.prompt.md": "deployment",
        }
        prompt_dir = GITHUB / "prompts"
        paths = sorted(prompt_dir.glob("*.prompt.md"))
        self.assertEqual(8, len(paths))
        allowed_fields = {"name", "description", "argument-hint", "agent", "model", "tools"}

        for path in paths:
            with self.subTest(path=path.name):
                frontmatter, body = load_frontmatter(path)
                self.assertTrue(set(frontmatter).issubset(allowed_fields))
                self.assertTrue(frontmatter.get("name"))
                self.assertTrue(frontmatter.get("description"))
                self.assertEqual("agent", frontmatter.get("agent"))
                self.assertIn("Local harness only", body)

        for prompt, workflow in expected_workflows.items():
            target = ROOT / ".devkit" / "workflows" / f"{workflow}.md"
            self.assertTrue(target.is_file(), f"{prompt} references missing workflow")

        init_body = (prompt_dir / "devkit-init.prompt.md").read_text(encoding="utf-8")
        self.assertIn(".devkit/skills/project-discovery.md", init_body)

    def test_internal_markdown_links_resolve(self):
        paths = [ROOT / "AGENTS.md"]
        paths.extend(GITHUB.rglob("*.md"))
        paths.append(ROOT / "docs" / "adapters" / "GITHUB-COPILOT.md")
        link_pattern = re.compile(r"\[[^\]]+\]\(([^)]+)\)")

        for source in paths:
            text = source.read_text(encoding="utf-8")
            for target in link_pattern.findall(text):
                if target.startswith(("https://", "http://", "mailto:")):
                    continue
                target_path = target.split("#", 1)[0]
                if not target_path:
                    continue
                resolved = (source.parent / target_path).resolve()
                with self.subTest(source=source.relative_to(ROOT), target=target):
                    self.assertTrue(resolved.is_file(), f"Missing target: {target}")

    def test_canonical_v10_paths_resolve(self):
        paths = [ROOT / "AGENTS.md"]
        paths.extend(GITHUB.rglob("*.md"))
        paths.append(ROOT / "docs" / "adapters" / "GITHUB-COPILOT.md")
        reference_pattern = re.compile(r"`(\.devkit/[^`]+)`")

        for source in paths:
            text = source.read_text(encoding="utf-8")
            for target in reference_pattern.findall(text):
                resolved = ROOT / target.rstrip("/")
                with self.subTest(source=source.relative_to(ROOT), target=target):
                    self.assertTrue(
                        resolved.is_file() or resolved.is_dir(),
                        f"Missing canonical V10 path: {target}",
                    )

    def test_registry_records_unverified_runtime_and_local_prompt_limit(self):
        registry_path = ROOT / ".devkit" / "config" / "agent-registry.yaml"
        registry = yaml.safe_load(registry_path.read_text(encoding="utf-8"))
        adapter = next(
            item for item in registry["entries"]
            if item["id"] == "github-copilot-vscode"
        )
        self.assertEqual("unverified", adapter["status"])
        self.assertIn("runtime integration not tested", adapter["source"])
        self.assertTrue(
            any("Local-harness only" in item
                for item in adapter["known_limitations"])
        )


if __name__ == "__main__":
    unittest.main()
