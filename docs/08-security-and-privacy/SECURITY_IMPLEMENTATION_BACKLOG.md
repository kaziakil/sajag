# SAJAG (সজাগ) — Security Implementation Backlog

**Date:** 2026-12-06

| Task ID | Group | Security Requirement & Scope | Risk Addressed | Priority | Dependencies | Verification |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| **SEC-TASK-01** | Foundation | Add CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy` headers in `next.config.ts` | `THM-06` (XSS/Clickjack) | **Must (MVP)** | None | Header & CSP check |
| **SEC-TASK-02** | Foundation | Configure Upstash Redis sliding-window rate limits + `no-store` headers | `THM-05` (DoS/Abuse) | **Must (MVP)** | Upstash provisioned | `TEST-SEC-03` |
| **SEC-TASK-03** | Core App | Implement in-memory OTP/PIN/phone redactor & Sentry `beforeSend` scrubber | `THM-02` (PII Leak) | **Must (MVP)** | None | `TEST-SEC-01` |
| **SEC-TASK-04** | Core App | Implement Zod `.strict()` + URL scheme/IP-literal/Punycode validator | `THM-01` (SSRF/Inj) | **Must (MVP)** | None | `TEST-SEC-02` |
| **SEC-TASK-05** | Foundation | Configure Better Auth RBAC + mandatory MFA + `audit_logs` for `/admin` | `THM-03` (Admin Takeover) | **Must (MVP)** | `DEC-006` spike | `TEST-SEC-05` |
| **SEC-TASK-06** | Core App | Enforce `verified`-only public intel queries & `disputed` immediate hide | `THM-04` (Poisoning) | **Must (Phase 3)** | `SEC-TASK-05` | `TEST-SEC-04` |
| **SEC-TASK-07** | Foundation | Enable GitHub secret scanning, `pnpm audit` in CI & branch protection | `THM-08` (Supply Chain) | **Must (MVP)** | `DEC-012` GitHub | GitHub CI |
| **SEC-TASK-08** | Advanced | Execute independent external VAPT / SSRF audit before public launch | All `THM-*` | **Must (Gate C)** | MVP Alpha | External VAPT report |
| **SEC-TASK-09** | Advanced | Build isolated URL worker (`Boundary 4`) & private FastAPI auth (Stage B+) | `THM-01`, `THM-07` | **Should (Post-MVP)** | `DEC-008` | Isolated SSRF tests |
