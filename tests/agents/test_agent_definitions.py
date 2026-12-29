import re
import unittest
from pathlib import Path

import yaml


ROOT = Path(__file__).resolve().parents[2]
AGENT_DIR = ROOT / ".devkit" / "agents"
REGISTRY = ROOT / ".devkit" / "config" / "module-registry.yaml"
REQUIRED_SECTIONS = (
    "Role and mission",
    "Responsibilities",
    "Required input",
    "Context to inspect",
    "Execution procedure",
    "Expected deliverables",
    "Quality standards",
    "Validation requirements",
    "Boundaries and prohibited actions",
    "Escalation and human approval conditions",
    "Handoff format",
)


class AgentDefinitionTests(unittest.TestCase):
    def test_all_registered_agents_have_complete_definitions(self):
        registry = yaml.safe_load(REGISTRY.read_text(encoding="utf-8"))
        agents = registry["agents"]
        self.assertEqual(19, len(agents))
        ids = [agent["id"] for agent in agents]
        self.assertEqual(len(ids), len(set(ids)))
        for agent in agents:
            path = ROOT / agent["path"]
            self.assertTrue(path.is_file(), agent["id"])
            content = path.read_text(encoding="utf-8")
            for section in REQUIRED_SECTIONS:
                self.assertIn(f"## {section}", content, f"{agent['id']}: {section}")
            self.assertTrue(content.strip(), agent["id"])

    def test_agents_reference_core_governance_and_never_claim_platform_subagents(self):
        definitions = list(AGENT_DIR.glob("*.md"))
        self.assertEqual(19, len([path for path in definitions if path.name != "README.md"]))
        for path in definitions:
            if path.name == "README.md":
                continue
            content = path.read_text(encoding="utf-8")
            self.assertIn("context-management.md", content, path.name)
            self.assertIn("approval", content.lower(), path.name)
        readme = (AGENT_DIR / "README.md").read_text(encoding="utf-8").lower()
        self.assertIn("not claims that a host supports independent subagents", readme)

    def test_role_files_are_nonempty_and_local_links_resolve(self):
        for path in AGENT_DIR.glob("*.md"):
            self.assertGreater(path.stat().st_size, 0, path.name)
            for target in re.findall(r"\[[^\]]+\]\(([^)#]+)(?:#[^)]*)?\)", path.read_text(encoding="utf-8")):
                if target.startswith(("https://", "http://")):
                    continue
                self.assertTrue((path.parent / target).resolve().exists(), f"{path.name}: {target}")

    def test_orchestration_and_human_approval_contracts_are_explicit(self):
        execution = (ROOT / ".devkit" / "core" / "execution-engine.md").read_text(encoding="utf-8").lower()
        self.assertIn("exactly one orchestrator", execution)
        self.assertIn("one integrator", execution)
        self.assertIn("delegated execution is unavailable", execution)
        self.assertIn("performs the work sequentially", execution)
        self.assertIn("disjoint file ownership", execution)
        governance = (ROOT / ".devkit" / "core" / "approval-governance.md").read_text(encoding="utf-8").lower()
        self.assertIn("explicit human approval", governance)
        self.assertIn("production deployment", governance)
        self.assertIn("database migrations", governance)
        permissions = yaml.safe_load(
            (ROOT / ".devkit" / "config" / "permissions.yaml").read_text(encoding="utf-8")
        )
        self.assertEqual("deny", permissions["defaults"]["production_access"])
        self.assertEqual("deny", permissions["defaults"]["secret_access"])
