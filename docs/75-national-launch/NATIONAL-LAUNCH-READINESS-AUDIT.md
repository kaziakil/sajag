# National Launch Readiness Audit — SAJAG (`v1.0.0-rc.1`)

| Dimension | Status | Evidence | Remaining Gap / Blocker | Approval |
| :--- | :---: | :--- | :--- | :---: |
| **Product Readiness** | **Passed with conditions** | `121/121` web tests, `5/5` Android, `12/12` E2E, `22/22` static pages | Real-world Stage B field comprehension unverified | Gate E |
| **Detection Readiness** | **Passed with conditions** | `rules-1.0.0` / `fusion-1.0.0` (`31/31` tests); 4-verdict policy | Real-world BN/Banglish FPR/FNR unmeasured | Gate E |
| **Security & Privacy** | **Blocked** | `7/7` security/RBAC tests, `0` prod vulns, PII redaction | `EX-04` Bangladesh legal review & `EX-05` external pentest | `EX-04`/`EX-05` |
| **Operational Readiness** | **Blocked** | Runbooks, `/api/v1/health/ready`, CI/CD ready | `DEC-012` Neon/Upstash/Vercel/Sentry/Resend & restore drill | `DEC-012` |
| **Trust Readiness** | **Passed with conditions** | `/privacy`, `/terms`, non-guarantee caveats, `/report` | Counsel review of `/terms` & `/privacy` (`EX-04`) | `EX-04` / `G4` |
