# SAJAG — Infrastructure & Operations Runbook

**Applies To:** Development (`local`/`development`), Staging (`staging`), and Production (`production`)  
**Last Updated:** `2026-12-07`

---

## 1. Environment Separation & Configuration
All environments are strictly isolated via `APP_ENV` (`local | development | staging | production`) and validated by `validateDeploymentEnvironment()` in `src/config/env.ts`:

| Variable | Local / Dev | Staging | Production | Notes |
|---|---|---|---|---|
| `APP_ENV` | `local` / `development` | `staging` | `production` | Prevents non-prod from targeting `sajag.org.bd` |
| `DATABASE_URL` | Optional local DB | Mandatory (Neon pooled) | Mandatory (Neon pooled) | Runtime queries & `Pool` transactions |
| `DATABASE_URL_UNPOOLED` | Optional | Mandatory (Neon direct) | Mandatory (Neon direct) | Used by `drizzle.config.ts` (`pnpm db:migrate`) |
| `UPSTASH_REDIS_REST_URL` / `TOKEN` | Optional | Recommended | Mandatory | 2000ms timeout + conservative memory fallback |
| `BETTER_AUTH_SECRET` | Optional (`>=32` chars) | Mandatory | Mandatory | Separate per environment |
| `BETTER_AUTH_URL` | `http://localhost:3000` | Staging HTTPS URL | `https://sajag.org.bd` | Must be `https://` in production |
| `RESEND_API_KEY` / `RESEND_FROM_EMAIL` | Optional | Optional | Recommended | Degrades gracefully if unconfigured |
| `SENTRY_DSN` / `SENTRY_ENVIRONMENT` | Optional | Recommended (`staging`) | Mandatory (`production`) | PII-scrubbed via `captureSafeException()` |

---

## 2. Neon PostgreSQL, Migrations & Backup/Recovery
- **Runtime Pool (`src/db/index.ts`):** Uses `@neondatabase/serverless` `Pool` (`max: 10`, `connectionTimeoutMillis: 5000`, `idleTimeoutMillis: 10000`) with `drizzle-orm/neon-serverless`.
- **Migrations:** Never auto-run migrations on application startup. Run `pnpm exec drizzle-kit check` in CI and `pnpm db:migrate` against `DATABASE_URL_UNPOOLED` during controlled release windows.
- **Backup & Recovery Targets (Pending Neon Provisioning `DEC-012`):**
  - **RPO:** `<= 15 minutes` (Neon Point-in-Time Recovery / WAL).
  - **RTO:** `<= 60 minutes` (branch restore + `DATABASE_URL` cutover).
  - **Restore Rehearsal Procedure:** Create an isolated Neon restore branch from timestamp `T`, run `pnpm exec drizzle-kit check` and `SELECT count(*) FROM scam_reports;`, verify integrity, and delete the test branch. *Must be executed and recorded once Neon staging is provisioned.*

---

## 3. Upstash Redis, Resend & Sentry
- **Redis (`src/server/rate-limit/limiter.ts`):** Policies include `analyze_message` (20/60s), `analyze_url` (20/60s), `reports` (5/300s), `feedback` (15/60s), `admin` (60/60s), and `auth` (10/300s). Requests use `AbortSignal.timeout(2000)` and fall back to a 50%-capped in-memory limiter in production if Redis is unreachable.
- **Resend (`src/server/notifications/service.ts`):** Requires SPF, DKIM, and DMARC TXT records on the sending domain (`sajag.org.bd`). Logs non-PII delivery status to `notification_delivery_logs`.
- **Sentry (`src/server/logging/sentry.ts`):** `captureSafeException()` scrubs OTP/PIN/NID tokens and sensitive metadata keys before transmitting to Sentry's Store API with `environment` and `release` tags.

---

## 4. Vercel, Domain/DNS & Security Headers
- **Vercel (`vercel.json`):** Region `sin1` (Singapore, closest to Bangladesh & Neon Singapore), `maxDuration: 15` for `src/app/api/**/*.ts`, `pnpm install --frozen-lockfile`, `pnpm build`.
- **Security Headers (`next.config.ts`):** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, `Content-Security-Policy`, and `Cache-Control: no-store` on `/api/*`, `/dashboard/*`, and `/admin/*`.
- **DNS & TLS:** Apex/CNAME records for `sajag.org.bd` and `staging.sajag.org.bd` pointing to Vercel with managed TLS 1.3; Better Auth callback URLs matched per environment.

---

## 5. Rollback & Incident Response Runbook
1. **Application Regression:** Promote previous known-good Vercel deployment immediately; because migrations are additive/backward-compatible, code rollback remains schema-compatible.
2. **Database Unavailable:** Check `/api/v1/health/ready` (`503`), inspect Neon status/connection pool, restore from Neon PITR branch if corruption occurred.
3. **Redis Unavailable:** `/api/v1/health/ready` reports `redis: "unreachable"` while keeping readiness `200` (if DB is up); conservative in-memory rate limiting protects endpoints until Upstash recovers.
4. **Suspected Credential Compromise:** Rotate affected secret (`BETTER_AUTH_SECRET`, `DATABASE_URL` password, `UPSTASH_REDIS_REST_TOKEN`, `RESEND_API_KEY`, or partner token hash revocation) in Vercel/GitHub Environments and redeploy.
