# SAJAG (সজাগ) — Backend Directory & Module Structure

| Field | Value |
| --- | --- |
| **Document ID** | `BE-03` |

---

## Directory Responsibilities

| Path | Responsibility |
| :--- | :--- |
| `src/app/api/v1/health/` & `health/ready/` | Operational liveness & readiness endpoints |
| `src/db/` | Neon HTTP Drizzle client (`index.ts`), schemas (`schema/*.ts`), SQL migrations (`migrations/*.sql`) |
| `src/server/errors/` | Centralised `AppError` & non-leaking `toSafeErrorResponse` |
| `src/server/logging/` | Structured JSON `logEvent` with `redactLogMetadata` |
| `src/server/rate-limit/` | Upstash Redis REST sliding-bucket `checkRateLimit` |
| `src/server/security/` | Server-side `assertRole` RBAC + MFA boundary |
| `src/server/repositories/` | Parameterised Drizzle queries (`indicators.ts`) |
| `src/server/services/` | Domain/infrastructure services (`health.ts`) |
| `src/config/env.ts` | Client & server Zod environment validation |
