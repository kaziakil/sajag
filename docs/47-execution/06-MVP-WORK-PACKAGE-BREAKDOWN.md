# 06 — MVP Work Package Breakdown (Prompt 56)

**Work Package:** `ST06-PH13-WP01`  
**Reconciliation:** Aligns `docs/01-governance/WORK_PACKAGE_REGISTER.md` with Prompt 55's `EX-01`–`EX-07` backlog.

---

## 1. Completed Core Engineering Work Packages (Verified in `v1.0.0-rc.1`)

All foundational product, architecture, detection engine, web UI, reporting/admin, user dashboard, Android codebase, QA (`111` web tests + `5` Android tests + `12` Playwright E2E), security hardening, launch/ops/ecosystem/growth/funding/legal/impact/expansion, and consolidation work packages (`ST01` through `ST06-PH12-WP01`) are **Completed** in the repository.

---

## 2. Remaining Pre-Launch Execution Work Packages

| WP / Backlog ID | Work Package Title | Owner Role | Dependencies | Exit Deliverable |
|---|---|---|---|---|
| **EX-01** | Cloud Infrastructure Provisioning (`DEC-012`) | DevOps / Platform Lead | Account access & env secrets | Provisioned Neon Postgres, Upstash Redis, Better Auth secret, Vercel Staging |
| **EX-02** | Staging Deployment, DB Migration & Smoke Verification | Backend / QA Lead | `EX-01` | Migrated schema, seeded moderator/awareness data, live staging health & E2E pass |
| **EX-03** | Android EAS Preview `.apk` Build & Physical Device QA | Mobile Lead | `EX-02` | Signed preview `.apk` + physical Android Share-to-Check test log |
| **EX-04** | Bangladesh Legal Counsel & Regulatory Sign-Off | Legal / Founder | `docs/43-legal/` | Counsel memo on Cyber Security Ordinance 2025, PDPO 2025 & entity structure |
| **EX-05** | External Penetration Test & P0/P1 Remediation | Security Lead / External Tester | `EX-02` | Pentest report + zero open Critical/High findings |
| **EX-06** | Phase B Controlled Human Pilot (`n = 20–50`) | Product / M&E Lead | `EX-02`, `EX-03`, `EX-04` | Pilot observation log, Bangla comprehension score, calibrated thresholds |
| **EX-07** | Gate G4 Sign-Off & Controlled Public Launch (`v1.0.0`) | Launch Commander | `EX-01`–`EX-06` | Production deploy, DNS/TLS live, Day-1 SRE monitoring active |
