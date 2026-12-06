# Health Checks and Service Status

## 1. Operational Endpoints
- `GET /api/v1/health`: Process liveness probe.
- `GET /api/v1/health/ready`: Dependency readiness probe (`503` when `DATABASE_URL` is unconfigured).
- `GET /api/v1/status`: Safe operational status (`service`, `status`, `environment`, `dependencies: { database, redis, auth }`) with `Cache-Control: no-store` and zero credential leakage (`tests/unit/deployment-readiness.test.ts`).
