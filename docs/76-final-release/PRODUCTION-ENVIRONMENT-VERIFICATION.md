# Production Environment Verification — SAJAG

- **Environment Separation Design:** `local`, `test`, `staging`, and `production` separated via `src/config/env.ts`, `.env.example`, and `.github/workflows/release.yml` (`environment: staging | production`).
- **Live Infrastructure Status:** **Blocked (`DEC-012`)** — Live Vercel (`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`), Neon PostgreSQL (`DATABASE_URL`, `DATABASE_URL_UNPOOLED`), Upstash Redis (`UPSTASH_REDIS_REST_*`), Sentry (`SENTRY_DSN`), Resend (`RESEND_API_KEY`), and custom domain (`EX-01`) have not yet been provisioned by the owner.
