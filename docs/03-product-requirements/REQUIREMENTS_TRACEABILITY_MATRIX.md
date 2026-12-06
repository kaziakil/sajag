# SAJAG (সজাগ) — Requirements Traceability Matrix (RTM)

**Date:** 2026-12-06

| Research Evidence / Finding | User Need / JTBD | Product Goal | Requirement ID(s) | Technical Component | Verification / Test | Release Gate |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `EVD-002`: >91% MFS fraud unrecovered | `JTBD-1`: Check urgent MFS SMS before acting | Pre-action protection | `FR-ANL-001`, `FR-ANL-003`, `FR-EDU-001` | Stage A Rules + `reason_code` UI + Helpline Card | Vitest rule tests + Playwright J1 | **Gate B / C** |
| `EVD-004` / CID: Phishing/APK links | `JTBD-2`: Check unfamiliar URLs safely | Safe URL verification | `FR-URL-001`, `NFR-SEC-01` | Static URL parser + Allowlist + PhishTank | Adversarial URL tests + SSRF audit | **Gate B / C** |
| `EVD-006`: Educated youth still fooled | Understand *why* something is risky | Explainable verdicts | `FR-ANL-003`, `NFR-A11-01` | 4-verdict template engine (never `"Safe"`) | Usability `EXP-B` + `axe-core` | **Gate B / C** |
| `EVD-007`: 88% avoid reporting; stigma | `JTBD-5`: Check/report without exposure | Privacy-first trust | `FR-ANL-002`, `FR-REP-001`, `NFR-PRV-01` | Zero login + In-memory OTP/PIN redactor + `no-store` | Redaction unit tests + Counsel review | **Gate B** |
| `EVD-009` / `Act No. 63 & 81 of 2026` | Lawful consent & anti-defamation | Accountable governance | `FR-ADM-001`, `FR-INT-001` | Better Auth MFA + 7-state moderation + Audit log | RBAC tests + Legal sign-off | **Gate B / C** |

> **Screen & API Traceability:** See [SCREEN_API_AND_REQUIREMENTS_TRACEABILITY.md](file:///Users/kazi/Projects/SAJAG/docs/11-wireframes/SCREEN_API_AND_REQUIREMENTS_TRACEABILITY.md) for full screen-ID (`PUB-001`..`ADM-008`) to `/api/v1/` endpoint mapping.
