# Changelog

All notable changes to this repository are documented here.

The format is based on Keep a Changelog principles and uses Semantic Versioning. The repository is early-stage/private; release history below is intentionally limited to implemented changes.

## [Unreleased]

### Added
- Phase 7 structural, configuration, catalog, workflow, adapter, security-indicator, stack-fixture, and CI validation framework.
- Machine-readable and human-readable validation reports.
- Phase 8 release documentation and release preparation workflows.

### Changed
- Updated repository release metadata to identify the package as `0.2.0-alpha.1`.

### Fixed
- Added safe report output handling and malformed configuration checks to the validation engine.
- Added stack-detection coverage for representative Next.js/NestJS, React/Node, Django, Spring Boot, ASP.NET, and Laravel metadata fixtures.

### Security
- Added read-only dependency and permission workflow checks.
- Added secret-pattern redaction and explicit limitation reporting.

### Removed
- No public package or supported integration has been removed.

### Known limitations
- Copilot runtime integration is not tested.
- The Windows, macOS, and Linux installer matrix has no hosted-run evidence yet.
- npm advisory access may be unavailable.
- No license, npm package availability, or publishing path has been approved.
