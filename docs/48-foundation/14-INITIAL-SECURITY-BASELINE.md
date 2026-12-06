# 14 — Initial Security Baseline

**Work Package:** `ST06-PH14-WP01`

---

## 1. Implemented Baseline Controls

1. **HTTP Security Headers ([next.config.ts](../../next.config.ts)):**
   - `poweredByHeader: false`
   - `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
   - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
   - `Content-Security-Policy` restricting `default-src`, `object-src 'none'`, `frame-ancestors 'none'`
   - `Cache-Control: no-store` on `/api/(.*)`, `/dashboard/(.*)`, `/admin/(.*)`
2. **Secret Isolation:** `.env.local` gitignored; `parseServerEnv()` blocks browser execution; `server-only` installed.
3. **Dependency Auditing:** `pnpm audit --audit-level=high --prod` enforced in CI.
4. **No Auth Bypasses:** Admin and dashboard routes remain protected by Better Auth + RBAC boundaries.
