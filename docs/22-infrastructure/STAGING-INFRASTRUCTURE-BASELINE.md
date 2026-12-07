# SAJAG — Staging Infrastructure Baseline

- **Date:** `2026-12-07` | **Baseline Commit:** `44f5c79` (`main`)
- **Stage A Status:** **`STAGE A BLOCKED`** (all external staging credentials are `UNSET`)

## Environment Variable & Resource Status
| Variable / Resource | Owner / Source | Status | Verification Command |
|---|---|---|---|
| `DATABASE_URL` & `DATABASE_URL_UNPOOLED` | Owner (Neon Staging) | **UNSET / Blocked** | `pnpm db:migrate` + `GET /api/v1/health/ready` |
| `UPSTASH_REDIS_REST_URL` & `TOKEN` | Owner (Upstash Staging) | **UNSET / Blocked** | `GET /api/v1/health/ready` (`redis: "reachable"`) |
| `BETTER_AUTH_SECRET` & `BETTER_AUTH_URL` | Owner / Staging Env | **UNSET / Blocked** | `pnpm staging:verify` |
| `RESEND_API_KEY` & `RESEND_FROM_EMAIL` | Owner (Resend) | **UNSET / Blocked** | Controlled staging email test |
| `SENTRY_DSN` & `SENTRY_ENVIRONMENT` | Owner (Sentry) | **UNSET / Blocked** | Controlled staging exception event |
| `VERCEL_TOKEN`, `ORG_ID`, `PROJECT_ID` | Owner (Vercel) | **UNSET / Blocked** | `.github/workflows/release.yml` (`staging`) |
