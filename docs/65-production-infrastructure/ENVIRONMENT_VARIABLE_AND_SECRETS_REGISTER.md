# Environment Variable and Secrets Register — SAJAG

Derived directly from `.env.example` and `src/config/env.ts`:

| Variable | Classification | Scope | Required In Prod | Consuming Modules |
| :--- | :--- | :--- | :---: | :--- |
| `NODE_ENV` | Runtime mode | Server / Build | Yes (`production`) | Next.js, logger, health |
| `APP_ENV` | Environment identifier | Server | Yes | `src/config/env.ts` |
| `NEXT_PUBLIC_APP_URL` | Public build-time URL | Client + Server | Yes | Metadata, sitemap, auth URLs |
| `DATABASE_URL` | Database credential (pooled) | Server-only | Yes | `src/db/index.ts`, Better Auth, `/api/v1/health/ready` |
| `DATABASE_URL_UNPOOLED` | Database credential (migrations) | CLI / CI Migrate | Yes | `drizzle-kit migrate` |
| `UPSTASH_REDIS_REST_URL` | Redis endpoint | Server-only | Yes | `src/server/rate-limit/limiter.ts`, `/api/v1/health/ready` |
| `UPSTASH_REDIS_REST_TOKEN` | Redis secret token | Server-only | Yes | `src/server/rate-limit/limiter.ts` |
| `BETTER_AUTH_SECRET` | Auth signing secret (min 32 chars) | Server-only | Yes | `src/server/auth/` |
| `BETTER_AUTH_URL` | Auth base callback URL | Server-only | Yes | `src/server/auth/` |
| `RESEND_API_KEY` | Email API secret | Server-only | Optional/Pilot | Transactional notifications |
| `SENTRY_DSN` | Error telemetry endpoint | Server/Client | Recommended | Observability (`DEC-012`) |

## Secret Hygiene Guarantees
- `parseServerEnv()` throws immediately if invoked in a browser (`typeof window !== "undefined"`).
- No secret values are committed to `.env.example` or logged in `src/server/logging/logger.ts`.
