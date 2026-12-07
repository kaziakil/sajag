# SAJAG — Local Development Guide

Run SAJAG completely on your local computer using **Next.js** and **PostgreSQL (Docker)** without needing Neon, Upstash, Vercel, Resend, or Sentry accounts.

---

## 1. Prerequisites
- **Node.js `24+`** and **pnpm `12+`**
- **Docker Desktop** (or PostgreSQL 16 running locally on port `5432`)

---

## 2. Exact Quickstart Commands

```bash
# 1. Install dependencies
pnpm install --frozen-lockfile

# 2. Generate .env.local (local Postgres URL + random BETTER_AUTH_SECRET)
pnpm local:setup

# 3. Start local PostgreSQL 16 container
docker compose up -d

# 4. Apply all Drizzle database migrations
pnpm db:migrate

# 5. Start the Next.js development server
pnpm dev
```

Open **http://localhost:3000** in your browser.

---

## 3. Verifying Local Operation
- **Liveness:** `curl http://localhost:3000/api/v1/health` → `200 OK`
- **Readiness (Database):** `curl http://localhost:3000/api/v1/health/ready` → `200 OK` (`checks.database: "reachable"`)
- **Automated Tests:**
  - `pnpm test` (unit & integration suite)
  - `pnpm exec vitest run --config android-app/vitest.config.ts` (Android core suite)
  - `pnpm test:e2e -- --project=chromium --reporter=list` (Playwright E2E + `axe-core` accessibility)

---

## 4. What Works Locally vs. External Infrastructure Limitations

| Feature | Local Status | Notes |
|---|---|---|
| Message & URL Scam Checking (`/check/message`, `/check/url`) | **Fully Functional** | Uses real `orchestrateAnalysis` + rule engine + metadata persistence to local PostgreSQL |
| Verdict Explanations, Feedback & Scam Reporting (`/report`) | **Fully Functional** | Persists reports, consent records, and status history to local PostgreSQL |
| Better Auth Registration & Login | **Fully Functional** | Email verification is relaxed only in `APP_ENV=local` so registration works without Resend |
| Dashboard, Saved Items, Data Export & Deletion | **Fully Functional** | Persisted in local PostgreSQL via `src/server/repositories/dashboard.ts` |
| Threat Intelligence & Admin Moderation | **Fully Functional** | Persists indicators, versions, moderation actions, and audit logs to local PostgreSQL |
| Rate Limiting | **Local In-Memory Fallback** | Conservative in-memory limiter (`src/server/rate-limit/limiter.ts`); distributed multi-instance limits require Upstash Redis |
| Email Notifications (Resend) | **Safely Disabled** | `APP_ENV=local` blocks outbound Resend emails and logs `unconfigured_skipped` |
| Error Tracking (Sentry) | **Optional / Disabled** | Logs structured redacted errors locally; remote Sentry requires `SENTRY_DSN` |
| Staging / Production Deployment | **External Only** | Requires Neon, Upstash, Vercel, Resend, Sentry, and DNS (`DEC-012`) |

---

## 5. Local Safety Guards
- `src/db/index.ts` refuses to connect when `APP_ENV=local` and `DATABASE_URL` references `neon.tech` or `sajag.org.bd`.
- `src/server/notifications/service.ts` refuses to send outbound Resend emails when `APP_ENV=local`.
- `src/config/env.ts` (`validateDeploymentEnvironment`) blocks non-production environments from targeting `sajag.org.bd`.
