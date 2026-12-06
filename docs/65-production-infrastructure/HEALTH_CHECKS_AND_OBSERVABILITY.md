# Health Checks and Observability — SAJAG

## 1. Inspected Health & Readiness Endpoints
- **Liveness (`/api/v1/health`):** Calls `getHealthStatus()`, sets `Cache-Control: no-store`, returns `200 OK` when the Next.js runtime is responsive.
- **Readiness (`/api/v1/health/ready`):** Checks `parseServerEnv()`, verifies `DATABASE_URL` and `UPSTASH_REDIS_REST_*` presence, executes `await db.execute(sql\`SELECT 1\`)`, and returns `200 OK` (`status: "ready"`) or `503` (`SERVICE_UNAVAILABLE` / `DATABASE_ERROR`) without exposing connection strings.
- **Admin Telemetry:** `/admin/system-health` and `/api/v1/admin/system-health` (RBAC + MFA protected).

## 2. Logging & Error Tracking Hygiene
- Structured logging via `src/server/logging/logger.ts` avoids raw PII or env secrets.
- `SENTRY_DSN` is declared in `.env.example` and `src/config/env.ts`; live Sentry project binding and source-map protection are pending `DEC-012`.
