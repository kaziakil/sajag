# SAJAG (সজাগ) — API & Integration Requirements

**Date:** 2026-12-06  
*(Consumer MVP uses internal Next.js `/api/v1/` Route Handlers; **no public institutional partner API is exposed in MVP**.)*

| Endpoint | Method | Purpose & Validation | Auth | Rate Limit & Cache |
| :--- | :---: | :--- | :--- | :--- |
| `/api/v1/health` | `GET` | Safe service health status *(already implemented)* | Public | `no-store` |
| `/api/v1/analyze/message` | `POST` | Validate `text` (10–2,000 chars) + optional `lang_hint`; redact OTP/PIN; return 4-verdict payload | Anonymous | Upstash strict limit (e.g., 20/min/IP); `no-store` |
| `/api/v1/analyze/url` | `POST` | Validate `http`/`https` URL; static/allowlist/PhishTank check; return 4-verdict payload | Anonymous | Upstash strict limit; `no-store` |
| `/api/v1/feedback` | `POST` | Record anonymous decision-change/helpfulness vote | Anonymous | Upstash moderate limit |
| `/api/v1/reports` | `POST` | Submit consent-gated, PII-redacted scam report into `user_reported` queue; return tracking ID | Anonymous | Strict anti-spam limit |
| `/api/v1/intelligence` | `GET` | *(Phase 3 / Should Have)* Search `verified` indicators only (`?q=`) | Public | Short edge/Redis cache for public verified items |
| `/api/v1/admin/moderation/*` | `GET/PATCH` | Queue triage, verify/reject/dispute/expire indicators & log audit trail | **Better Auth RBAC + MFA** | Admin only; `no-store` |
