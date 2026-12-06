# Staging Readiness Report — Directive 001

- **Build & Code Readiness:** **Verified** (`pnpm format:check`, `pnpm typecheck`, `pnpm lint`, `pnpm test`, `android-app` Vitest, `pnpm audit`, and `pnpm build` all pass cleanly).
- **Environment Separation:** `local`, `test`, `staging`, and `production` separated via `.env.example`, `src/config/env.ts`, and `.github/workflows/release.yml`.
- **Database & Redis Provisioning Requirements (`DEC-012`):**
  1. Neon PostgreSQL (`sin1`): bind `DATABASE_URL` + `DATABASE_URL_UNPOOLED`, apply `pnpm db:migrate` (`0000_stale_jamie_braddock.sql`), verify `/api/v1/health/ready` (`200 OK`), and run isolated backup restore drill.
  2. Upstash Redis (`sin1`): bind `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` so `checkRateLimit()` runs in `mode: "upstash"` rather than `unconfigured_bypass`.
  3. Vercel (`sin1`): bind `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `SENTRY_DSN`, `RESEND_API_KEY`, and enable Preview Deployment Protection.
- **Production Deployment Status:** **NOT deployed** — awaiting owner `DEC-012` provisioning and `Gate E`/`Gate G4` approvals.
