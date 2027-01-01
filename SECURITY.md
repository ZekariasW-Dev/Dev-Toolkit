# Security Policy

## Supported scope

This repository currently provides source and local tooling for Dev Toolkit V10. It does not provide a hosted service.

## Reporting vulnerabilities

Do not publish secrets or exploit details in public issues. Report suspected vulnerabilities privately to the repository owner or a maintainer-designated private security channel. Include affected files, reproduction steps, impact, and suggested remediation without credentials or private data.

Until a private reporting channel is published, do not disclose an exploit publicly. You may open a general issue asking for a security contact if no private channel is available.

## Secret handling

- Never commit credentials, private keys, connection strings, or environment exports.
- Reference approved secret names or locations instead of values.
- Rotate or revoke exposed credentials through the approved owner process.
- Validation reports must redact secret values.

## Supply-chain and release controls

Third-party actions should be pinned to reviewed commit SHAs. Pull-request workflows must not receive privileged secrets. Production publication and deployment require named human approval outside this repository's automation.

## Known limitations

Local secret-pattern scanning is not a complete secret detection system. npm advisory access is not an unconditional pass; it is reported as `NOT TESTED` when unavailable. Hosted CI and Copilot runtime behavior may differ from local Windows evidence.
