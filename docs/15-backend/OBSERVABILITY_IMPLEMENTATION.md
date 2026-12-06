# SAJAG (সজাগ) — Observability Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `BE-13` |

---

## Health, Readiness & Telemetry

- **`GET /api/v1/health`:** Liveness metadata (`service`, `status`, `environment`, `databaseConfigured`, `timestamp`).
- **`GET /api/v1/health/ready`:** Bounded readiness check verifying `DATABASE_URL` + `SELECT 1` without leaking credentials (`200` ready / `503` unconfigured or unreachable).
- **Sentry Readiness:** `SENTRY_DSN` slot defined in `src/config/env.ts` and `.env.example`; activation requires PII scrubbing rules (`beforeSend`) before production.
