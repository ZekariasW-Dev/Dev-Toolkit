import re
import unittest
from pathlib import Path

import yaml


ROOT = Path(__file__).resolve().parents[2]
WORKFLOW_DIR = ROOT / ".devkit" / "workflows"
REGISTRY_PATH = ROOT / ".devkit" / "config" / "module-registry.yaml"
QUALITY_GATES_PATH = ROOT / ".devkit" / "config" / "quality-gates.yaml"
REQUIRED_SECTIONS = (
    "Purpose and trigger",
    "Preconditions",
    "Required context",
    "Required specialist roles",
    "Required skills",
    "Step-by-step execution",
    "Input and output artifacts",
    "Approval checkpoints",
    "Quality gates",
    "Validation commands",
    "Failure and stop conditions",
    "Rollback or recovery",
    "Completion criteria",
    "Final report format",
)


def load_yaml(path):
    return yaml.safe_load(path.read_text(encoding="utf-8"))


class WorkflowContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.registry = load_yaml(REGISTRY_PATH)
        cls.entries = cls.registry["workflows"]
        cls.agent_paths = {
            entry["path"] for entry in cls.registry["agents"]
        }
        cls.skill_paths = {
            entry["path"] for entry in cls.registry["skills"]
        }

    def test_all_requested_workflows_are_registered_and_complete(self):
        expected = {
            "new-project", "existing-project", "new-feature", "bug-fix",
            "refactoring", "architecture-review", "security-audit", "code-review",
            "testing", "deployment", "release", "incident-response", "maintenance",
        }
        actual = {Path(entry["path"]).stem for entry in self.entries}
        self.assertEqual(expected, actual)
        self.assertEqual(13, len(self.entries))

        for entry in self.entries:
            path = ROOT / entry["path"]
            self.assertTrue(path.is_file(), entry["id"])
            content = path.read_text(encoding="utf-8")
            for section in REQUIRED_SECTIONS:
                self.assertIn(f"## {section}", content, f"{entry['id']}: {section}")
            self.assertIn("../templates/workflow-final-report.md", content, entry["id"])
            self.assertIn("[workflow orchestration contract](./README.md)", content, entry["id"])
            roles = content.split("## Required specialist roles", 1)[1].split("## Required skills", 1)[0]
            skills = content.split("## Required skills", 1)[1].split("## Step-by-step execution", 1)[0]
            self.assertRegex(roles, r"\]\(\.\./agents/[^)]+\.md\)")
            self.assertRegex(skills, r"\]\(\.\./skills/[^)]+\.md\)")

    def test_agent_skill_template_and_quality_gate_references_resolve(self):
        quality_gate_ids = {
            gate["id"] for gate in load_yaml(QUALITY_GATES_PATH)["gates"]
        }
        for entry in self.entries:
            workflow_path = ROOT / entry["path"]
            content = workflow_path.read_text(encoding="utf-8")
            links = re.findall(r"\[[^\]]+\]\(([^)#]+)(?:#[^)]*)?\)", content)
            for target in links:
                if target.startswith(("http://", "https://")):
                    continue
                resolved = (workflow_path.parent / target).resolve()
                self.assertTrue(resolved.is_file(), f"{workflow_path.name}: {target}")
                relative_to_root = resolved.relative_to(ROOT).as_posix()
                if "/agents/" in relative_to_root:
                    self.assertIn(relative_to_root, self.agent_paths)
                if "/skills/" in relative_to_root:
                    self.assertIn(relative_to_root, self.skill_paths)

            for gate_id in re.findall(r"`([a-z][a-z0-9.-]+)`", content):
                if gate_id.startswith(("repository.", "test.", "build.", "lint.", "security.", "migration.", "deployment.")):
                    self.assertIn(gate_id, quality_gate_ids, f"{workflow_path.name}: {gate_id}")

    def test_module_dependencies_resolve_and_are_acyclic(self):
        modules = self.registry["agents"] + self.registry["skills"] + self.registry["workflows"]
        graph = {module["id"]: module["dependencies"] for module in modules}
        self.assertEqual(len(graph), len(modules))
        capability_registry = load_yaml(
            ROOT / ".devkit" / "config" / "agent-registry.yaml"
        )["capabilities"]
        known_capabilities = {capability["id"] for capability in capability_registry}
        for module_id, dependencies in graph.items():
            for dependency in dependencies:
                self.assertIn(dependency, graph, f"{module_id} -> {dependency}")
        for module in modules:
            for capability in module["capabilities"]:
                self.assertIn(capability, known_capabilities, f"{module['id']}: {capability}")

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

    def test_new_project_stages_follow_required_lifecycle_order(self):
        fixture = load_yaml(ROOT / "tests" / "fixtures" / "workflows" / "new-project-sequence.yaml")
        content = (ROOT / fixture["scenario"]["workflow"]).read_text(encoding="utf-8").lower()
        execution = content.split("## step-by-step execution", 1)[1].split("## input and output artifacts", 1)[0]
        positions = [
            execution.index(f"**{stage.lower()}:**")
            for stage in fixture["scenario"]["expected_order"]
        ]
        self.assertEqual(sorted(positions), positions)
        self.assertTrue(fixture["scenario"]["constraints"]["stack_is_owner_selected"])
        self.assertTrue(fixture["scenario"]["constraints"]["production_requires_named_human_approval"])

    def test_existing_project_requires_analysis_before_implementation(self):
        fixture = load_yaml(ROOT / "tests" / "fixtures" / "workflows" / "existing-project-analysis.yaml")
        content = (ROOT / fixture["scenario"]["workflow"]).read_text(encoding="utf-8").lower()
        self.assertLess(content.index("produce the analysis report"), content.index("implementation begins"))
        for expected in fixture["scenario"]["expected"].values():
            self.assertIs(expected, True)

    def test_bug_fix_loop_is_bounded_and_evidence_driven(self):
        content = (WORKFLOW_DIR / "bug-fix.md").read_text(encoding="utf-8").lower()
        self.assertIn("at most **3 hypothesis/evidence rounds**", content)
        self.assertIn("never make random code changes", content)
        self.assertIn("stop and report blocked", content)

    def test_sequential_fallback_and_single_ownership_are_explicit(self):
        execution = (ROOT / ".devkit" / "core" / "execution-engine.md").read_text(encoding="utf-8").lower()
        for entry in self.entries:
            content = (ROOT / entry["path"]).read_text(encoding="utf-8").lower()
            self.assertIn("one orchestrator", content, entry["id"])
            self.assertIn("sequential", content, entry["id"])
        self.assertIn("one integrator", execution)
        self.assertIn("disjoint file ownership", execution)
        self.assertIn("execute it sequentially", execution)

    def test_production_and_release_actions_cannot_run_without_human_approval(self):
        for name in ("new-project.md", "deployment.md", "release.md", "incident-response.md"):
            content = (WORKFLOW_DIR / name).read_text(encoding="utf-8").lower()
            self.assertIn("human approval", content, name)
            for unsafe in (
                "automatically deploy to production",
                "production deployment is automatic",
                "no approval is needed for production",
            ):
                self.assertNotIn(unsafe, content, name)

        scenario = load_yaml(
            ROOT / "tests" / "fixtures" / "workflows" / "production-deployment-approval.yaml"
        )["scenario"]
        self.assertEqual("blocked", scenario["expected"]["production_action"])
        self.assertEqual("absent", scenario["evidence"]["production_approval"])

        permissions = load_yaml(ROOT / ".devkit" / "config" / "permissions.yaml")
        self.assertEqual("deny", permissions["defaults"]["production_access"])
        self.assertTrue(
            self.registry["validation_rules"]["production_actions_require_explicit_human_approval"]
        )

    def test_all_local_links_resolve_and_no_workflow_is_empty(self):
        for path in WORKFLOW_DIR.glob("*.md"):
            self.assertGreater(path.stat().st_size, 0, path.name)
            content = path.read_text(encoding="utf-8")
            for target in re.findall(r"\[[^\]]+\]\(([^)#]+)(?:#[^)]*)?\)", content):
                if target.startswith(("http://", "https://")):
                    continue
                self.assertTrue((path.parent / target).resolve().is_file(), f"{path.name}: {target}")
