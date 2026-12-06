# Security and Privacy Release Review — SAJAG (`v1.0.0-rc.1`)

- **Verified Controls:**
  - `next.config.ts`: Strict `CSP`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Cache-Control: no-store` on `/api/*`, `/dashboard/*`, `/admin/*`.
  - `src/config/env.ts`: `parseServerEnv()` throws if invoked in browser.
  - `src/server/security/`: Least-privilege RBAC + `mfaVerified: true` required for `moderator`/`admin`.
  - `src/lib/security/`: Client/server PII redaction (`[NID_REDACTED]`, `[SECRET_REDACTED]`), URL privacy, and `events.ts` privacy-preserving analytics (no raw messages/URLs/OTPs).
  - Main request-path SSRF protection (no blind server-side fetching of untrusted URLs); file uploads disabled in RC1.
- **Open External Gates:** `EX-04` (Bangladesh legal review) and `EX-05` (independent pentest on `DEC-012` staging). Regulatory compliance is **not** claimed prior to `EX-04`/`EX-05`.
