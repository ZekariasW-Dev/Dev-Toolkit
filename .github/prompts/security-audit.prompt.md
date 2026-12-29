---
name: security-audit
description: Conduct an authorized defensive repository security review and report evidence-backed findings and limitations.
argument-hint: '[authorized scope]'
agent: agent
---

**Local harness only.** In Copilot Agent Mode, select the V10 Security Reviewer and follow the canonical security-audit workflow.

Read `.devkit/workflows/security-audit.md`, `.devkit/skills/security-threat-modeling.md`, and `.devkit/core/approval-governance.md`. Stay within the authorized repository/scope. Review relevant trust boundaries, data flows, authorization, secrets handling, dependencies, and controls using static defensive analysis. Do not exploit, access production/external systems, or reproduce secret values. Separate confirmed findings from hypotheses, include impact and safe remediation direction, and escalate suspected active compromise through the approved owner.
