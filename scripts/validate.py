#!/usr/bin/env python3
"""Run V10 static validation and optionally execute project quality checks."""

from __future__ import annotations

import argparse
import json
import platform
import re
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.validation_engine import RepositoryValidator, ValidationReport


def _run(command: list[str], cwd: Path, timeout: int = 300) -> tuple[int | None, str, str]:
    try:
        result = subprocess.run(
            command,
            cwd=cwd,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            shell=False,
            timeout=timeout,
        )
        return result.returncode, result.stdout, result.stderr
    except (OSError, subprocess.SubprocessError):
        return None, "", ""


def _safe_output_directory(requested: Path) -> Path:
    lexical = requested if requested.is_absolute() else ROOT / requested
    lexical = Path(os.path.abspath(lexical))
    try:
        relative = lexical.relative_to(ROOT)
    except ValueError as error:
        raise ValueError("Report output directory must remain inside this repository.") from error
    current = ROOT
    for segment in relative.parts:
        current = current / segment
        if current.is_symlink():
            raise ValueError("Report output directory must not traverse symbolic links.")
    resolved = lexical.resolve()
    try:
        resolved.relative_to(ROOT)
    except ValueError as error:
        raise ValueError("Report output directory resolves outside this repository.") from error
    resolved.mkdir(parents=True, exist_ok=True)
    return resolved


def _atomic_write(path: Path, content: str) -> None:
    if path.is_symlink() or (path.exists() and not path.is_file()):
        raise ValueError("Refusing to replace a non-file or symbolic-link report target.")
    descriptor, temporary_name = tempfile.mkstemp(prefix=".phase-7-", dir=path.parent)
    temporary = Path(temporary_name)
    try:
        with os.fdopen(descriptor, "w", encoding="utf-8", newline="\n") as output:
            output.write(content)
        os.replace(temporary, path)
    finally:
        if temporary.exists():
            temporary.unlink()


def _add_test_evidence(report: ValidationReport, label: str, command: list[str], output: str, error: str, code: int | None) -> None:
    combined = output + "\n" + error
    count_match = re.search(r"(?:# tests |ℹ tests |Ran )(\d+)(?: tests)?", combined)
    test_count = count_match.group(1) if count_match else "unknown"
    skipped_match = re.search(r"(?:# skipped |ℹ skipped |skipped[=:])(\d+)", combined, re.IGNORECASE)
    skipped = int(skipped_match.group(1)) if skipped_match else 0
    if code == 0 and skipped == 0:
        status = "PASS"
        evidence = [f"{label} exited successfully; {test_count} tests reported and no skips detected."]
    elif code == 0:
        status = "WARNING"
        evidence = [f"{label} exited successfully but reported {skipped} skipped tests; skipped checks are not passes."]
    elif code is None:
        status = "NOT TESTED"
        evidence = [f"{label} could not be started or exceeded its time limit."]
    else:
        status = "FAIL"
        evidence = [f"{label} exited with status {code}; output is withheld from the report."]
    report.add(
        "TEST", status, "high" if status == "FAIL" else "info",
        evidence, "tests", "Re-run the declared project test command and resolve failures or skips before release.",
    )


def _run_tests(report: ValidationReport, root: Path) -> None:
    npm = shutil.which("npm.cmd") if os.name == "nt" else shutil.which("npm")
    npm_command = [npm or "npm", "test"]
    commands = [
        ("Installer build and lifecycle tests", npm_command),
        ("Toolkit contract and validation tests", [sys.executable, "-m", "unittest", "discover", "-s", "tests", "-v"]),
    ]
    for label, command in commands:
        code, stdout, stderr = _run(command, root)
        _add_test_evidence(report, label, command, stdout, stderr, code)


def _run_audit(report: ValidationReport, root: Path) -> None:
    command = [shutil.which("npm.cmd") or "npm", "audit", "--omit=dev", "--audit-level=high", "--json"] if os.name == "nt" else ["npm", "audit", "--omit=dev", "--audit-level=high", "--json"]
    code, stdout, stderr = _run(command, root, timeout=120)
    try:
        result: Any = json.loads(stdout)
    except json.JSONDecodeError:
        result = None

    if not isinstance(result, dict) or result.get("error"):
        status = "NOT TESTED"
        if "403" in (stdout + stderr):
            evidence = ["The configured npm advisory endpoint returned HTTP 403; dependency exposure could not be determined."]
        else:
            evidence = ["npm audit did not return a machine-readable advisory result; dependency exposure could not be determined."]
    else:
        vulnerabilities = result.get("metadata", {}).get("vulnerabilities", {})
        if not isinstance(vulnerabilities, dict):
            vulnerabilities = {}
        high_critical = int(vulnerabilities.get("high", 0) or 0) + int(vulnerabilities.get("critical", 0) or 0)
        total = sum(int(vulnerabilities.get(level, 0) or 0) for level in ("info", "low", "moderate", "high", "critical"))
        if code == 0 and total == 0:
            status = "PASS"
            evidence = ["npm audit reported no production dependency advisories at or above the configured threshold."]
        elif high_critical > 0 or code not in (0, None):
            status = "FAIL" if high_critical > 0 else "WARNING"
            evidence = [f"npm audit reported {high_critical} high/critical and {total} total production advisories."]
        else:
            status = "WARNING"
            evidence = [f"npm audit reported {total} production advisories below the configured high threshold."]
    report.add(
        "AUDIT", status, "high" if status == "FAIL" else "medium",
        evidence, "package-lock.json",
        "Review npm audit through an available advisory endpoint; remediate or explicitly disposition findings.",
    )


def _render_markdown(document: dict[str, Any]) -> str:
    summary = document["summary"]
    counts = summary["status_counts"]
    lines = [
        "# Dev Toolkit V10 Phase 7 Validation",
        "",
        f"- Generated: {document['generated_at']}",
        f"- Environment: {document['environment'].get('os', 'unknown')}, "
        f"Python {document['environment'].get('python', 'unknown')}, "
        f"Node {document['environment'].get('node', 'unknown')}",
        f"- Release readiness: **{summary['release_readiness']}**",
        "",
        "## Status summary",
        "",
        "| Status | Findings |",
        "|---|---:|",
    ]
    for status in ("PASS", "FAIL", "WARNING", "NOT TESTED"):
        lines.append(f"| {status} | {counts[status]} |")
    lines.extend(["", "## Findings", ""])
    for finding in document["findings"]:
        evidence = " ".join(finding["evidence"])
        lines.extend([
            f"### {finding['id']} — {finding['status']} ({finding['severity']})",
            "",
            f"- Evidence: {evidence}",
            f"- Affected file: `{finding['affected_file']}`",
            f"- Recommended action: {finding['recommended_action']}",
            "",
        ])
    lines.extend([
        "## Release assessment",
        "",
        "This report assesses validation evidence only; it does not authorize publishing or deployment. "
        "A NOT_READY result requires closing failed checks and obtaining evidence for untested compatibility areas.",
        "",
    ])
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate Dev Toolkit V10 repository contracts and safety.")
    parser.add_argument("--output-dir", type=Path, default=ROOT / "docs" / "validation")
    parser.add_argument("--run-tests", action="store_true", help="Run npm test and the Python unittest suite.")
    parser.add_argument("--audit", action="store_true", help="Query npm's production dependency advisory endpoint.")
    parser.add_argument(
        "--require-dynamic-checks", action="store_true",
        help="Exit non-zero unless requested test and dependency checks return PASS.",
    )
    parser.add_argument(
        "--cross-os-matrix-passed", action="store_true",
        help="Use only in a readiness job that depends on successful Windows/macOS/Linux installer matrix jobs.",
    )
    args = parser.parse_args()

    if args.require_dynamic_checks and not (args.run_tests or args.audit):
        parser.error("--require-dynamic-checks requires --run-tests and/or --audit.")

    report = RepositoryValidator(ROOT, cross_os_matrix_passed=args.cross_os_matrix_passed).run()
    if args.run_tests:
        _run_tests(report, ROOT)
    if args.audit:
        _run_audit(report, ROOT)

    node_code, node_out, _ = _run(["node", "--version"], ROOT, timeout=10)
    node_version = node_out.strip().lstrip("v") if node_code == 0 else "unavailable"
    document = report.to_dict(
        ROOT,
        {"os": platform.system(), "python": platform.python_version(), "node": node_version},
    )
    try:
        output_dir = _safe_output_directory(args.output_dir)
        json_path = output_dir / "phase-7.json"
        markdown_path = output_dir / "phase-7-summary.md"
        _atomic_write(json_path, json.dumps(document, indent=2, ensure_ascii=False) + "\n")
        _atomic_write(markdown_path, _render_markdown(document))
    except (OSError, ValueError) as error:
        parser.error(str(error))

    try:
        json_label = json_path.resolve().relative_to(ROOT).as_posix()
    except ValueError:
        json_label = json_path.name
    try:
        markdown_label = markdown_path.resolve().relative_to(ROOT).as_posix()
    except ValueError:
        markdown_label = markdown_path.name
    print(f"Validation report: {json_label}")
    print(f"Human summary: {markdown_label}")
    counts = document["summary"]["status_counts"]
    print("Finding statuses: " + ", ".join(f"{key}={counts[key]}" for key in ("PASS", "FAIL", "WARNING", "NOT TESTED")))
    print(f"Release readiness: {document['summary']['release_readiness']}")

    if report.has_failures():
        return 1
    if args.require_dynamic_checks:
        required = [item for item in report.findings if item.id.startswith(("V10-TEST-", "V10-AUDIT-"))]
        if any(item.status != "PASS" for item in required):
            return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
