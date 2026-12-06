# API Security Review — SAJAG

## 1. API Inventory & Protection Matrix
All 22+ API routes under `src/app/api/` were built and verified in `pnpm build` and automated tests.

| Endpoint Group | Validation | Auth / RBAC | Caching | Error Handling |
| :--- | :--- | :--- | :--- | :--- |
| `/api/v1/analyze/message`, `/api/v1/analyze/url` | Strict Zod schemas (`src/lib/validation/api.ts`) | Public + Rate Limiter | `no-store` | `toSafeErrorResponse()` |
| `/api/v1/reports`, `/api/v1/reports/[id]/status` | Zod payload & status validation | Public submit / Scoped status | `no-store` | `toSafeErrorResponse()` |
| `/api/v1/feedback`, `/api/v1/intelligence/correction` | Zod structured feedback validation | Public / Authenticated | `no-store` | `toSafeErrorResponse()` |
| `/api/v1/dashboard/*` | Zod schemas | Authenticated user session | `no-store` | User-scoped fail-closed |
| `/api/v1/admin/*` | Zod schemas | Staff session + `mfaVerified` + RBAC | `no-store` | Audit-logged + fail-closed |
| `/api/v1/health`, `/api/v1/health/ready`, `/api/v1/status` | N/A | Public operational readiness | `no-store` | Non-sensitive status summary |

## 2. Key API Hardening Controls
- **No-Store Enforcement:** Both `next.config.ts` (`/api/(.*)`) and `apiSuccess()`/`apiError()` helpers explicitly set `Cache-Control: no-store`.
- **Uniform Error Envelope:** `apiError()` and `toSafeErrorResponse()` prevent stack traces, SQL errors, or internal IP/host leaks.
- **Strict Content-Type & Schema Parsing:** Malformed JSON and out-of-bounds payloads return HTTP `400 VALIDATION_ERROR`.
