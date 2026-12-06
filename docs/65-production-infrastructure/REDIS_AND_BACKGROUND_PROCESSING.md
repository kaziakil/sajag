# Redis and Background Processing — SAJAG

## 1. Current Implementation (`src/server/rate-limit/limiter.ts`)
- **Provider:** Upstash Redis REST API (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`).
- **Policies (`RATE_LIMIT_POLICIES`):**
  - `analyze_message`: `20` req / `60s`
  - `analyze_url`: `20` req / `60s`
  - `reports`: `5` req / `300s`
  - `feedback`: `15` req / `60s`
  - `admin`: `60` req / `60s`
- **Key Format & Expiry:** `sajag:rl:{policyKey}:{identifier}:{bucket}` with `EXPIRE` set on first increment (`count === 1`) — zero PII stored in Redis keys.

## 2. Failure Behaviour & Production Hardening Note
- **Observed Behaviour:** When Redis env vars are missing or an Upstash HTTP call fails, `checkRateLimit()` returns `{ allowed: true, mode: "unconfigured_bypass" }`.
- **Risk Assessment:** Safe for local development and CI, **must be monitored in production** so a Redis outage does not silently leave `/api/v1/reports` or `/api/v1/analyze/*` unthrottled without operator alert.
- **Background Processing:** SAJAG `v1.0.0-rc.1` executes analysis synchronously within `maxDuration: 15` (`vercel.json`); no external job queue platform is required for RC1.
