# Defect and Risk Register — SAJAG

Consolidated from `docs/01-governance/RISK_REGISTER.md` and `docs/76-final-release/FINAL-RELEASE-BLOCKER-REGISTER.md`:

| Issue ID | Title | Category | Severity | Component | Status | Owner |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- |
| `BLK-01` | `DEC-012` live Neon/Upstash/Vercel/Sentry/Resend unprovisioned | Operational | **P0** | Production Infra | **Open (Blocked)** | Project Owner |
| `BLK-02` | `EX-05` independent penetration test not executed | Security | **P0** | Live Staging | **Open (Blocked)** | Owner / Security |
| `BLK-03` | `EX-04` Bangladesh legal counsel review pending | Legal / Privacy | **P0** | `/privacy`, `/terms`, DPAs | **Open (Blocked)** | Owner / Legal |
| `BLK-04` | `EX-01` production domain & DNSSEC/TLS unconfigured | Operational | **P1** | Domain / Vercel | **Open (Blocked)** | Project Owner |
| `BLK-05` | Stage B real-world BN/Banglish FPR/FNR unmeasured | Detection Quality | **P1** | Detection / Verdict | **Open (Blocked)** | Pilot / Detection Lead |
| `BLK-06` | `partner-sandbox.ts` in-memory `Map` (sandbox only) | Technical | **P2** | Partner API | **Deferred (Stage 7)** | Engineering |
| `VULN-01..03` | Open redirect, error leakage, API `no-store` caching | Security | High/Med | `auth`, `app-error`, `next.config` | **Resolved & Verified** | `security-hardening.test.ts` |
