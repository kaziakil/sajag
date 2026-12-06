# SAJAG (সজাগ) — Frontend Security Standards

| Field | Value |
| --- | --- |
| **Document ID** | `FE-14` |
| **Files** | `src/lib/security/sanitize.ts`, `src/config/env.ts` |

---

## Implemented Frontend Security Controls

- **Server/Client Boundary:** `parseServerEnv()` throws if invoked in browser (`typeof window !== "undefined"`); `src/db/` uses `server-only`.
- **Safe URL Handling:** `isSafePublicHttpUrl()` and `defangDisplayUrl()` ensure submitted URLs are never rendered as clickable `<a>` links, iframes, or automatic navigations.
- **XSS & Injection Prevention:** Zero `dangerouslySetInnerHTML` usage; all user text renders via React's escaped text nodes.
- **No Client Secrets / Admin Gate Note:** Zero API keys in client bundles; `/admin` currently uses `AdminShell` placeholder and **must** be gated by Better Auth MFA + RBAC server middleware before any staging/production deployment.
