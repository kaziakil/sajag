# SAJAG (সজাগ) — Frontend Security Specification (Next.js / React)

**Date:** 2026-12-06

---

## 1. XSS, DOM & Dependency Controls
- **Zero Unsafe HTML:** Prohibit `dangerouslySetInnerHTML`, `eval`, and direct DOM injection; rely on React JSX escaping.
- **External Links:** Render user-submitted or reference URLs as plain text or `rel="noopener noreferrer"`; never auto-preview untrusted links.
- **Client Bundle Hygiene:** Enforce `import "server-only"` on `src/db/`, `src/server/`, and `parseServerEnv()`; never expose secrets via `NEXT_PUBLIC_`.
- **Dependency Integrity:** Use `pnpm install --frozen-lockfile` and `pnpm-workspace.yaml` `allowBuilds` allowlist.

## 2. Recommended Browser Security Headers & CSP
Configure in `next.config.ts` / middleware:
- `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://*.sentry.io; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self';` *(tighten `script-src` with nonces when dynamic scripts require it)*.
- `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options`: `nosniff`
- `Referrer-Policy`: `strict-origin-when-cross-origin`
- `Permissions-Policy`: `camera=(), microphone=(), geolocation=()`
