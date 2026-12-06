# SAJAG Decision Register (`DEC-001` – `DEC-016` Reconciled)

*(Reconciled with `docs/01-governance/DECISION_LOG.md` and `OWNER-DECISION-REGISTER.md`)*

| Decision ID | Title | Class | Approval Status | Outcome / Rationale |
| :--- | :--- | :---: | :---: | :--- |
| `DEC-001` | Final MVP scope lock | A | **Approved** | Public Bangla/English message & URL checking, reporting, awareness, dashboard, admin; uploads deferred |
| `DEC-002` | Technology stack | A | **Approved** | Next.js 16 App Router, TypeScript strict, Tailwind, Drizzle/Neon, Upstash, Better Auth |
| `DEC-003` | Web versus Android priority | A | **Approved** | Web-first RC1 (`22/22` static pages) + Android share-to-check core (`5/5` tests) |
| `DEC-004` | Android framework | A | **Approved** | Share-to-check confirmation workflow (`ACTION_SEND` without background SMS surveillance) |
| `DEC-005` | Authentication provider | A | **Approved** | Better Auth + server-side `assertRole()` + `mfaVerified` staff enforcement |
| `DEC-006` | Database & hosting (`sin1`) | A | **Approved** | Neon PostgreSQL (`neon-http`) + Vercel Singapore (`sin1`); live provisioning tracked as `DEC-012`/`ISSUE-001` |
| `DEC-007` | Data collection minimisation | A | **Approved** | Anonymous checking permitted; optional consent separated |
| `DEC-008` | Data retention & deletion | A | **Approved** | User export/delete APIs (`/api/v1/dashboard/data/{export,delete}`) + `redactSensitiveTokens()` |
| `DEC-009` | Conservative 4-verdict policy | A | **Approved** | `likely_scam`, `suspicious`, `no_red_flags`, `cant_tell`; zero safety guarantees |
| `DEC-010` | ML integration strategy | A | **Approved** | Fail-safe disabled in RC1 (`ml-pipeline.test.ts`); retraining deferred until consented field data |
| `DEC-011` | Threat-intelligence publication | A | **Approved** | `moderator` verify -> `admin` publish separation; zero report-volume auto-publication |
| `DEC-012` | Live infra provisioning & URL rep | A | **Awaiting Owner Approval** | Owner must provision Neon, Upstash, Vercel, Sentry, Resend (`ISSUE-001`) |
| `DEC-013` | Public intelligence directory scope | A | **Approved** | Verified, non-PII indicators only with correction/appeal routes |
| `DEC-014` | Institutional API scope | A | **Approved** | Isolated `/api/partner/v1/*` sandbox + `/developers` portal; production partner access held |
| `DEC-015` | Pilot readiness gates (`A–E`) | A | **Awaiting Owner Approval** | `Gate E` required before Stage B Closed Alpha (`10–20` participants) |
| `DEC-016` | Production launch authority | A | **Awaiting Owner Approval** | `Gate G4`/`G5` explicit owner approval required before production deployment or public launch |
