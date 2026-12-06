# Database and Infrastructure Security

## 1. PostgreSQL & Drizzle ORM (`src/db/`)
- Parameterised queries via Drizzle ORM prevent SQL injection.
- Environment isolation separates local/test in-memory mode from staging/production Neon PostgreSQL (`DEC-012`).

## 2. Redis & Vercel Hosting
- Upstash Redis rate-limiting and cache keys are scoped with TTL expiration (`DEC-012` pending provisioning).
- `poweredByHeader: false` and strict `next.config.ts` security headers protect Vercel deployments; private user endpoints are never publicly cached (`Cache-Control: no-store`).
