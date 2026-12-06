# Deployment and Rollback Guide — SAJAG

## 1. Staging / Production Deployment Sequence (Owner-Approved Only)
1. Verify `DEC-012` environment variables (`DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `UPSTASH_REDIS_REST_*`, `BETTER_AUTH_*`, `NEXT_PUBLIC_APP_URL`, `SENTRY_DSN`, `RESEND_API_KEY`) are isolated per environment.
2. Snapshot Neon database -> apply `pnpm db:migrate` via `DATABASE_URL_UNPOOLED`.
3. Trigger `.github/workflows/release.yml` (`staging` first, then `production` after owner approval).
4. Run post-deploy checks: `/api/v1/health` (`200 OK`), `/api/v1/health/ready` (`200 OK`), security headers (`no-store`, `CSP`, `HSTS`).

## 2. Rollback Procedure
- Promote previous healthy Vercel deployment alias (`vercel rollback`).
- Revert environment variable changes if config-related.
- Keep retracted threat indicators (`status = 'retracted'`) intact in PostgreSQL; never run destructive schema down-migrations on production.
