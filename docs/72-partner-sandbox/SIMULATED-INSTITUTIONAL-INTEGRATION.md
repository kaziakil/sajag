# Simulated Institutional Integration — SAJAG Demo Financial Services

Executed end-to-end against real `/api/partner/v1/*` route handlers in `tests/unit/ecosystem-partner.test.ts`:
1. Registered fictional sandbox org **`SAJAG Demo Financial Services`** (`partnerId: "sajag-demo-financial"`, `dailyQuota: 5`).
2. Executed `POST /api/partner/v1/analyze/message` with `Idempotency-Key: demo-req-001` (`200`, `sandbox: true`).
3. Executed `POST /api/partner/v1/analyze/url` (`200`).
4. Retrieved partner-owned result via `GET /api/partner/v1/results/[id]` (`200`); verified cross-partner IDOR rejection (`404`).
5. Verified `GET /api/partner/v1/usage` (`2` endpoints metered) and `GET /api/partner/v1/intelligence/feed` (`synthetic: true`).
6. Rotated credential (`oldToken` -> `401`, `rotatedToken` -> `200`) and triggered `429 RATE_LIMITED` at quota boundary.
