# SAJAG — Neon PostgreSQL Staging Integration

- **Status:** **Implemented Locally / Blocked on Live Neon Provisioning**
- **Driver:** `@neondatabase/serverless` `Pool` + `drizzle-orm/neon-serverless` (`src/db/index.ts`, `max: 10`, `connectionTimeoutMillis: 5000`, `idleTimeoutMillis: 10000`).
- **Migrations:** `0000_stale_jamie_braddock.sql` + `0001_lowly_hiroim.sql` (`28` tables). Verified locally via `pnpm exec drizzle-kit check` (`Everything's fine`).
- **Blocker:** `DATABASE_URL` and `DATABASE_URL_UNPOOLED` are `UNSET` and no local PostgreSQL/Docker daemon is running.
- **Next Action:** Once Owner provisions Neon staging, run `pnpm db:migrate` using `DATABASE_URL_UNPOOLED` and verify `GET /api/v1/health/ready` returns `200` (`database: "reachable"`).
