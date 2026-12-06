# Security and Privacy Reassessment — SAJAG (Sprint 21)

## 1. Verified Controls
- `tests/unit/security-hardening.test.ts` (`4/4`), `tests/unit/auth-rbac.test.ts` (`3/3`), `pnpm audit --audit-level=high --prod` (`0` vulnerabilities).
- Client/server PII redaction (`pii-redactor.ts`), strict CSP/HSTS/`no-store` (`next.config.ts`), fail-closed `toSafeErrorResponse()`, and privacy-preserving analytics (`events.ts`).

## 2. Unresolved Blockers
- **`EX-04` (Bangladesh Legal Review):** Pending counsel sign-off.
- **`EX-05` (Independent Pentest):** Pending live staging deployment (`DEC-012`).
- **`DEC-012` (Upstash Redis):** `src/server/rate-limit/limiter.ts` falls back to `unconfigured_bypass` until Upstash env vars are provisioned.
- **No Claim of Full Compliance:** Absence of pilot incidents (`0` because pilot not started) does not imply live compliance or pentest clearance.
