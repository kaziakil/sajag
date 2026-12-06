# Database Deployment and Migration Runbook — SAJAG

## 1. Inspected Drizzle & Neon Configuration
- **Config:** `drizzle.config.ts` (`dialect: "postgresql"`, `schema: "./src/db/schema/index.ts"`, `out: "./src/db/migrations"`, `strict: true`, `verbose: true`).
- **Driver:** `@neondatabase/serverless` (`neon-http`) in `src/db/index.ts` — stateless HTTP queries prevent serverless connection-pool exhaustion under concurrent Vercel invocations.
- **Current Migration:** `src/db/migrations/0000_stale_jamie_braddock.sql` (`11,101` bytes) with Drizzle snapshot metadata in `src/db/migrations/meta/`.

## 2. Standard Migration Procedure
1. Edit Drizzle schema under `src/db/schema/`.
2. Generate SQL: `pnpm db:generate` (`drizzle-kit generate`).
3. Inspect generated SQL in `src/db/migrations/` for destructive `DROP`/`ALTER` statements.
4. Apply to isolated local/staging DB using `DATABASE_URL_UNPOOLED`: `pnpm db:migrate`.
5. Run `pnpm exec vitest run tests/unit/database-schema.test.ts` and staging smoke checks.
6. Take Neon pre-migration branch/snapshot before applying to production (`Owner Approval Gate`).

## 3. Expand-and-Contract & Rollback Rule
- Never run `drizzle-kit migrate` automatically on serverless cold start.
- Prefer additive columns/tables first; defer destructive drops to a subsequent release.
- Destructive data migrations cannot be automatically rolled back — restore from Neon point-in-time snapshot instead.
