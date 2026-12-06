# Final Functional Validation Report — SAJAG

Executed on `2026-12-07` against `v1.0.0-rc.1`:
- **Web Unit & Integration Suite (`pnpm test`):** **`35/35` files, `121/121` tests passed** covering public routes, message/URL checking (valid, empty, malformed, punycode, shorteners, sensitive params), all 4 verdict states, reporting, awareness, user dashboard, admin RBAC/moderation, and partner sandbox APIs.
- **Android Suite (`android-app/vitest.config.ts`):** **`1/1` file, `5/5` tests passed** (HTTPS enforcement, `ACTION_SEND` confirmation, offline cache restriction, Bearer + `Idempotency-Key`).
- **SSRF Invariant Verified:** Main request-path URL checking performs static/lexical/reputation analysis without server-side fetching of untrusted user-submitted URLs.
