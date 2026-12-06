# Updated Threat Model (STRIDE) — SAJAG

This threat model updates earlier Sprint 4 security assumptions (`docs/34-security/`) against the complete `v1.0.0-rc.1` surface area (Sprints 9–16).

## 1. Threat Matrix
| Category | Threat Vector | Target | Existing Control | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Spoofing** | Forged staff session or unverified MFA cookie | `/admin/*`, `/api/v1/admin/*` | `assertRole()` requires valid session + `mfaVerified: true` for `moderator`/`admin` | Implemented and verified |
| **Spoofing** | Open redirect on `/admin/login` callback | Auth redirect flow | `isSafeRelativeRedirect()` enforces safe relative paths (`auth-rbac.test.ts`) | Implemented and verified |
| **Tampering** | Malicious URL / SSRF / punycode homograph payload | `/api/v1/analyze/url` | Strict Zod validation, URL privacy/canonicalization (`src/lib/security/url-privacy.ts`), zero server-side blind fetch of untrusted targets | Implemented and verified |
| **Tampering** | Poisoned threat-intel or unverified user report | Threat Intel DB | Public reports enter `pending_review`; only `admin` can publish verified indicators (`indicators:publish`) | Implemented and verified |
| **Information Disclosure** | User pastes OTP, PIN, or NID in scam message | `/api/v1/analyze/message`, `/api/v1/reports` | `hasLikelySensitiveSecret()` client warning + `redactSensitiveTokens()` server-side `[NID_REDACTED]` / `[SECRET_REDACTED]` scrubbing | Implemented and verified |
| **Information Disclosure** | Stack trace / DB connection string leak in 500 error | All `/api/v1/*` routes | `toSafeErrorResponse()` + `Cache-Control: no-store` | Implemented and verified |
| **Denial of Service** | Automated flooding of message/URL/report endpoints | Public APIs | Rate-limit layer (`src/server/rate-limit/limiter.ts`) + `vercel.json` `maxDuration: 15` | Implemented (in-memory fallback); Redis backed pending `DEC-012` |
| **Elevation of Privilege** | `authenticated_user` invoking `moderator` or `admin` APIs | `/api/v1/admin/*`, moderation APIs | Least-privilege RBAC matrix (`hasPermission()` in `src/server/security/rbac.ts`) | Implemented and verified |
