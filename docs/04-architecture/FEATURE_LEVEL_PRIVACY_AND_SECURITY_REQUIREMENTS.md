# SAJAG (সজাগ) — Feature-Level Privacy & Security Requirements

**Date:** 2026-12-06

| Feature Area | Mandatory Privacy & Security Controls | Security Acceptance Test |
| :--- | :--- | :--- |
| **Message Analysis (`FR-ANL-*`)** | Zod size cap (2,000 chars); in-memory OTP/PIN/phone masking; zero raw text in Sentry/Vercel logs; `Cache-Control: no-store`. | `TEST-SEC-01`: Submit test OTP `123456` → assert masked in memory & absent from logs. |
| **URL Analysis (`FR-URL-*`)** | Reject non-`http(s)` & RFC1918/loopback/metadata IPs; treat URL as untrusted string; no SSRF from Next.js. | `TEST-SEC-02`: Submit `http://169.254.169.254` & `javascript:alert(1)` → assert `400` & 0 outbound calls. |
| **Reporting (`FR-REP-*`)** | Explicit credential warning; `consent_research` unchecked by default; PII redaction before DB write; Upstash rate limit. | `TEST-SEC-03`: Submit without `consent_moderation` → assert `400`; flood > limit → assert `429`. |
| **Intelligence (`FR-INT-*`)** | Expose `verified` status only; hide `user_reported`/`disputed`; immediate hide on appeal; zero submitter PII. | `TEST-SEC-04`: Query unverified/disputed record on `/api/v1/intelligence` → assert excluded. |
| **Admin (`FR-ADM-*`)** | Better Auth RBAC + mandatory MFA; least-privilege roles (`moderator` cannot change roles); immutable audit log. | `TEST-SEC-05`: Call admin route unauthenticated (`401`) & as wrong role (`403`). |
