# Asset and Data Inventory — SAJAG

## 1. Classification Levels
- **Public:** Published awareness guides, verified threat-intel summaries, public FAQ/glossary/quizzes, `/api/v1/health`.
- **Internal / Operational:** System health metrics, ML classification metadata, audit logs, rate-limit counters.
- **Confidential / User-Submitted:** Submitted suspicious messages, URLs, user scam reports, feedback/corrections.
- **Restricted / Regulated:** User account records, staff MFA state, Better Auth secrets (`BETTER_AUTH_SECRET`), database credentials (`DATABASE_URL`), redacted PII tokens (never stored unredacted in secondary review queues).

## 2. Data Inventory Table
| Asset | Storage / Module | Sensitivity | Redaction / Protection | Retention Control |
| :--- | :--- | :--- | :--- | :--- |
| Submitted Messages | Analysis pipeline + optional history | Confidential | `redactSensitiveTokens()` strips PIN/OTP/NID | User-deletable via `/api/v1/dashboard/data/delete` |
| Submitted URLs | URL pipeline + results | Confidential | `url-privacy.ts` strips tracking/query tokens where applicable | Same as analysis history |
| Scam Reports | `src/server/reporting/` | Confidential | Redacted before moderation queue; reporter privacy protected | Lifecycle-managed |
| User Accounts & Auth | Better Auth (`src/server/auth.ts`) | Restricted | Salted/hashed credentials; `BETTER_AUTH_SECRET` server-only | Account deletion API |
| Threat Indicators | `src/server/threat-intel/` | Public (verified) / Internal (draft) | Provenance tracked; `admin` publish gate | Versioned / revocable |
| Admin Audit Logs | `src/server/admin/audit.ts` | Internal | Append-only admin action trail; `no-store` headers | Immutable audit retention |
| Uploaded Files | Disabled in MVP (`v1.0.0-rc.1`) | N/A | File uploads explicitly disabled | N/A |
