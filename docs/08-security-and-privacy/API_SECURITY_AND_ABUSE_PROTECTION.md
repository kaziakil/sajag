# SAJAG (সজাগ) — API Security & Abuse Protection

**Date:** 2026-12-06

---

- **Strict Boundary Validation:** Zod `.strict()` schemas rejecting unexpected fields, oversized payloads (`>2,000` chars for messages, `>2,048` chars for URLs), and non-JSON content types.
- **Differentiated Upstash Rate Limits *(provisional, tuned after load testing)*:**
  - `/api/v1/analyze/message` & `/url`: strict per-IP sliding window (`429 RATE_LIMITED`).
  - `/api/v1/reports`: tighter hourly cap + `Idempotency-Key` support to prevent duplicate spam.
  - `/api/v1/admin/*` & auth routes: strict brute-force lockout + MFA.
- **CORS & Headers:** Restrictive same-origin CORS (no `*` on authenticated routes); `Cache-Control: no-store` on all analysis and admin responses; non-leaking `apiError` JSON envelopes.
- **OpenAPI Security:** Never expose internal ML worker routes or unapproved partner endpoints in public OpenAPI specs.
