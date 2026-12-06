# 23 — Ecosystem Integration Test Plan (`tests/unit/ecosystem-partner.test.ts`)

- **Executed & Passed:**
  - Scope enforcement (`403` when `intel:contribute` missing).
  - Provenance validation (`400` when missing).
  - PII redaction & candidate-only ingestion (`status: "candidate"`).
  - Cross-partner isolation (`403` on cross-org read).
  - Credential revocation (`401` after `revokeSandboxCredential`).
- **Pending Live Infra:** Redis per-partner rate limiting (`DEC-012`) and staging partner HTTP route tests.
