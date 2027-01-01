import json
import tempfile
import unittest
from pathlib import Path

import yaml

from scripts.validate import _atomic_write, _safe_output_directory
from scripts.validation_engine import (
    RepositoryValidator,
    schema_errors,
    scan_secret_patterns,
    strict_yaml_load,
)


ROOT = Path(__file__).resolve().parents[2]


class ValidationFrameworkTests(unittest.TestCase):
    def test_strict_yaml_rejects_duplicate_keys_and_preserves_github_on_key(self):
        with self.assertRaises(yaml.YAMLError):
            strict_yaml_load("permission: allow\npermission: deny\n")
        self.assertIn("on", strict_yaml_load("on:\n  pull_request:\n"))
        with self.assertRaises(yaml.YAMLError):
            strict_yaml_load("? [unhashable]\n: value\n")

    def test_malformed_registry_values_are_reported_without_crashing(self):
        validator = RepositoryValidator(ROOT)
        validator.validate_catalogs(
            {
                "module-registry": {
                    "agents": [{"id": [], "path": [], "dependencies": [[]], "capabilities": [[]], "risk": []}],
                    "skills": [],
                    "workflows": [],
                },
                "agent-registry": {"capabilities": [{"id": []}]},
            }
        )
        self.assertTrue(any(item.status == "FAIL" for item in validator.report.findings))

    def test_configuration_schema_rejects_missing_and_unknown_fields(self):
        errors = schema_errors(
            "permissions",
            {
                "schema_version": "1.0",
                "defaults": {
                    "repository_write": "allow",
                    "network_access": "deny",
                    "secret_access": "deny",
                    "production_access": "deny",
                    "destructive_action": "deny",
                    "database_write": "require_approval",
                    "unexpected": True,
                },
                "action_rules": [],
                "stop_conditions": ["approval_missing"],
                "validation_rules": {},
            },
        )
        self.assertTrue(any("unknown fields" in error for error in errors))
        self.assertTrue(any("unknown" in error.lower() or "missing required fields" in error for error in errors))

    def test_secret_scanner_returns_rule_and_line_without_secret_value(self):
        token = "ghp_" + ("A" * 40)
        detected = scan_secret_patterns("safe text\n" + token + "\n")
        serialized = json.dumps(detected)
        self.assertEqual([(2, "github-token")], detected)
        self.assertNotIn(token, serialized)

    def test_broken_markdown_links_are_reported_with_source_location(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            source = root / "guide.md"
            source.write_text("[missing](./absent.md)\n", encoding="utf-8")
            validator = RepositoryValidator(root)
            validator.validate_markdown_links()
            finding = next(item for item in validator.report.findings if item.id.startswith("V10-LINK-"))
            self.assertEqual("FAIL", finding.status)
            self.assertEqual("guide.md", finding.affected_file)
            self.assertNotIn("absent.md", json.dumps(finding.as_dict()))

    def test_report_output_is_repository_scoped_and_atomic_write_replaces_file(self):
        with tempfile.TemporaryDirectory() as temporary:
            outside = Path(temporary) / "reports"
            with self.assertRaises(ValueError):
                _safe_output_directory(outside)

            target = Path(temporary) / "report.json"
            _atomic_write(target, '{"status":"PASS"}\n')
            self.assertEqual('{"status":"PASS"}\n', target.read_text(encoding="utf-8"))
            _atomic_write(target, '{"status":"WARNING"}\n')
            self.assertEqual('{"status":"WARNING"}\n', target.read_text(encoding="utf-8"))

    def test_current_repository_static_validation_has_no_failures(self):
        report = RepositoryValidator(ROOT).run()
        failures = [item for item in report.findings if item.status == "FAIL"]
        self.assertEqual([], failures, "\n".join(f"{item.id}: {item.evidence}" for item in failures))
        self.assertTrue(any(item.status == "NOT TESTED" for item in report.findings))


if __name__ == "__main__":
    unittest.main()
