# Penetration Test Readiness Package — SAJAG (`EX-05`)

> [!IMPORTANT]
> This package prepares SAJAG `v1.0.0-rc.1` for an independent third-party penetration test (`EX-05`). **No external pentest has been conducted yet**, and staging deployment remains gated on `DEC-012`.

## 1. In-Scope Targets (Once `DEC-012` Staging Is Live)
- Public web routes (`/`, `/check/message`, `/check/url`, `/report`, `/intelligence`, `/learn`)
- Public APIs (`/api/v1/analyze/message`, `/api/v1/analyze/url`, `/api/v1/reports`, `/api/v1/feedback`, `/api/v1/intelligence/correction`)
- Authenticated User Dashboard (`/dashboard/*`, `/api/v1/dashboard/*`)
- Staff Moderation & Admin Workspace (`/admin/*`, `/api/v1/admin/*`, `/api/auth/[...all]`)

## 2. Priority Test Scenarios for Assessors
1. **Authentication & Staff MFA Bypass:** Attempt to access `/api/v1/admin/*` without session, with `authenticated_user` role, or with `mfaVerified: false`.
2. **IDOR / Cross-User Access:** Attempt to read, export, or delete another user's `/api/v1/dashboard/*` history or reports.
3. **Injection & XSS:** Test Bangla/English RTL/LTR mixed payloads, punycode URLs, and script tags in message/URL/report inputs.
4. **Rate-Limit & Abuse Resistance:** Validate burst behavior on `/api/v1/analyze/*` and `/api/v1/reports` once Redis (`DEC-012`) is bound.
5. **Error & Header Leakage:** Verify `Cache-Control: no-store`, `CSP`, and `toSafeErrorResponse()` across malformed requests.
