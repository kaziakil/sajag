# Remediation and Acceptance Report — SAJAG (Sprint 17)

## 1. Summary of Security Posture at `v1.0.0-rc.1`
No open Critical or High code/dependency vulnerabilities were observed in `v1.0.0-rc.1` during Sprint 17 verification (`pnpm audit --audit-level=high --prod` returned `No known vulnerabilities found`; `120/120` automated tests and `pnpm build` passed).

## 2. Control Acceptance Matrix
| Control Area | Classification | Evidence |
| :--- | :--- | :--- |
| HTTP Security Headers (`CSP`, `HSTS`, `X-Frame-Options`, `no-store`) | **Implemented and verified** | `next.config.ts`, `tests/unit/security-hardening.test.ts` |
| Environment & Server-Only Secret Isolation | **Implemented and verified** | `src/config/env.ts`, `import "server-only"` |
| Fail-Closed Error Sanitization (`toSafeErrorResponse`) | **Implemented and verified** | `src/server/errors/app-error.ts`, `tests/unit/security-hardening.test.ts` |
| RBAC Matrix, Staff MFA Gate & Safe Redirects | **Implemented and verified** | `src/server/security/`, `tests/unit/auth-rbac.test.ts` |
| PII Redaction (NID/PIN/OTP in EN & BN) & URL Privacy | **Implemented and verified** | `src/lib/security/pii-redactor.ts`, `url-privacy.ts` |
| File Upload Attack Surface Elimination | **Implemented and verified (Disabled)** | Disabled by design in `v1.0.0-rc.1` |
| Production Dependency Hygiene | **Implemented and verified** | `pnpm audit --audit-level=high --prod` (`0` issues) |
| Live DB TLS, Backups, Redis Rate Limiting | **Blocked by external dependency (`DEC-012`)** | Pending staging infrastructure provisioning |
| Bangladesh Legal Sign-Off (`EX-04`) | **Blocked by external approval (`EX-04`)** | Checklist prepared in `BANGLADESH_LEGAL_REVIEW_CHECKLIST.md` |
| Independent Penetration Test (`EX-05`) | **Blocked by external dependency (`EX-05`)** | Scope prepared in `PENETRATION_TEST_READINESS_PACKAGE.md` |
