# Redis and Background Workflows

## 1. Upstash Redis (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`)
- Used strictly for rate limiting, short-lived cache entries, and idempotency keys with explicit TTLs.
- Never used as permanent primary storage for user records or raw sensitive messages.

## 2. Background Workflows
Scheduled intelligence expiry, notification dispatch, and retention cleanups should run via Vercel Cron or a durable job runner (e.g., Trigger.dev/Inngest) once `DEC-012` infrastructure is provisioned, avoiding long-running work inside user-facing API handlers.
