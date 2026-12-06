# SAJAG Issue Register (`ISSUE-001` – `ISSUE-009`)

| Issue ID | Title | Category | Severity | Component | Status | Linked Risk / Dep | Verification / Resolution |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| `ISSUE-001` | Live Neon/Upstash/Vercel/Sentry/Resend (`DEC-012`) unprovisioned | Dependency Failure | **P0** | Prod Infra | **Blocked** | `RISK-010`, `DEP-004..006` | Pending Owner `DEC-012` provisioning & `/api/v1/health/ready` `200` |
| `ISSUE-002` | Independent staging penetration test (`EX-05`) not executed | Security | **P0** | Live Staging | **Blocked** | `RISK-010`, `DEP-012` | Pending `DEC-012` staging + external pentest report |
| `ISSUE-003` | Bangladesh legal counsel review (`EX-04`) not completed | Legal / Privacy | **P0** | `/privacy`, `/terms` | **Blocked** | `RISK-011`, `DEP-010` | Pending counsel sign-off on `BANGLADESH_LEGAL_REVIEW_CHECKLIST.md` |
| `ISSUE-004` | Official production domain & DNSSEC/TLS (`EX-01`) unconfigured | Infrastructure | **P1** | Domain / DNS | **Blocked** | `RISK-010`, `DEP-006` | Pending owner domain binding |
| `ISSUE-005` | Stage B real-world BN/Banglish field accuracy unmeasured | Detection Quality | **P1** | Detection / Verdict | **Blocked** | `RISK-001`, `RISK-007`, `DEP-007` | Pending Owner `Gate E` & consented Stage B pilot |
| `ISSUE-006` | `partner-sandbox.ts` uses in-memory `Map` (sandbox only) | Functional / Tech | **P2** | Partner API | **Open (Deferred)** | `RISK-008` | Accepted deferral for RC1 sandbox; DB persistence in Stage 7 |
| `ISSUE-007` | Open redirect on admin login query param | Security | **P1** | `src/server/auth/` | **Closed** | `VULN-01` | Fixed via `isSafeRelativeRedirect()` (`auth-rbac.test.ts` `3/3`) |
| `ISSUE-008` | Potential DB/stack leakage in 500 error responses | Security | **P0** | `app-error.ts` | **Closed** | `VULN-02` | Fixed via `toSafeErrorResponse()` (`security-hardening.test.ts` `4/4`) |
| `ISSUE-009` | Missing `Cache-Control: no-store` on sensitive routes | Security | **P1** | `next.config.ts` | **Closed** | `VULN-03` | Enforced in `next.config.ts` & `apiSuccess`/`apiError` (`4/4`) |
