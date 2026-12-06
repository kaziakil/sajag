# API Security Hardening

## 1. Implemented Hardening (`next.config.ts` & `src/lib/validation/api.ts`)
- **HTTP Security Headers (`next.config.ts`):** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Strict-Transport-Security`, `Content-Security-Policy` (`frame-ancestors 'none'`, `object-src 'none'`).
- **No-Store Caching:** `apiSuccess` and `apiError` set `Cache-Control: no-store`; `next.config.ts` also sets `no-store` on `/api/*`, `/dashboard/*`, and `/admin/*`.
- **Safe Errors:** `toSafeErrorResponse` maps unexpected exceptions to generic `500` envelopes without leaking DB hosts, credentials, or stack traces.
- **Content-Type & Schema:** POST routes enforce `application/json` (`415` otherwise) and Zod schema validation (`400` on malformed/oversized input).
