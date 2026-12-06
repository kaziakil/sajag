# Release Readiness Tracker — SAJAG (`v1.0.0-rc.1`)

- **Current Classification:** **`Conditionally ready`** (NOT deployed to production; NOT publicly launched).

| Gate | Requirement | Status | Evidence / Blocker |
| :--- | :--- | :---: | :--- |
| **Build & Regression** | `format:check`, `typecheck`, `lint`, `test` (`121/121`), Android (`5/5`), `build` (`22/22`) | **Passed** | Observed `2026-12-07` |
| **Dependency & Code Security** | `pnpm audit --prod`, CSP/HSTS/`no-store`, RBAC/MFA, PII redaction | **Passed** | Observed `2026-12-07` |
| **Infrastructure (`DEC-012` / `EX-01`)** | Neon, Upstash, Vercel, Sentry, Resend, Domain, Restore Drill | **Blocked** | Owner provisioning required |
| **Legal & External Pentest (`EX-04`/`EX-05`)** | Bangladesh counsel sign-off & staging penetration test | **Blocked** | External execution required |
| **Pilot Validation (`Gate E`)** | Stage B Closed Alpha (`10–20` participants) BN/Banglish field check | **Blocked** | Owner approval required |
| **Production Launch (`Gate G4`)** | Explicit owner sign-off for public launch | **Blocked** | Pending all gates above |
