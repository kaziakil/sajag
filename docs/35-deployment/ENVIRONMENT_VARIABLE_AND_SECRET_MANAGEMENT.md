# Environment Variable and Secret Management

## 1. Classification (`.env.example`)
- **Public (Browser-Safe):** `NEXT_PUBLIC_APP_URL`, `EXPO_PUBLIC_SAJAG_API_URL`
- **Server-Only Secrets (Never `NEXT_PUBLIC_*`):** `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `BETTER_AUTH_SECRET`, `RESEND_API_KEY`, `SENTRY_DSN`

## 2. Governance
- `.env.example` contains placeholders only (verified by `tests/unit/deployment-readiness.test.ts`).
- Production secrets are stored in Vercel Environment Variables (Production scope only) and rotated immediately on any suspected exposure.
