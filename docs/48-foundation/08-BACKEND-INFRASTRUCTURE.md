# 08 — Backend Infrastructure

**Work Package:** `ST06-PH14-WP01`

---

## 1. API Versioning & Route Structure

All public and platform APIs are versioned under `/api/v1/` (`src/app/api/v1/`), alongside Better Auth handlers under `/api/auth/[...all]/`.

---

## 2. Standard Response & Error Envelope ([src/lib/validation/api.ts](../../src/lib/validation/api.ts))

- `apiSuccess(data, status)` returns a consistent JSON success payload.
- `apiError(code, message, status, details?)` returns structured, safe error responses with language-independent error codes (`VALIDATION_ERROR`, `UNAUTHORIZED`, `FORBIDDEN`, `RATE_LIMITED`, `NOT_FOUND`, `DATABASE_ERROR`, `SERVICE_UNAVAILABLE`, `INTERNAL_ERROR`) and never leaks stack traces or credentials.

---

## 3. Health Endpoints

- **Liveness:** `GET /api/v1/health` (`src/app/api/v1/health/route.ts`) confirms the web process is responsive.
- **Readiness:** `GET /api/v1/health/ready` (`src/app/api/v1/health/ready/route.ts`) checks `DATABASE_URL` and executes `SELECT 1` via Drizzle; returns `503 SERVICE_UNAVAILABLE` when `DATABASE_URL` is unconfigured or `503 DATABASE_ERROR` if unreachable — never falsely reporting an unverified dependency as healthy.
