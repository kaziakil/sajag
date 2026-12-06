# 09 — Database Integration Readiness

**Work Package:** `ST06-PH14-WP01`

---

## 1. Stack & Configuration

- **Provider Target:** Neon PostgreSQL (`@neondatabase/serverless`) — serverless-compatible HTTP/WebSocket driver.
- **ORM & Migrations:** Drizzle ORM (`drizzle-orm`) + `drizzle-kit` configured in [drizzle.config.ts](../../drizzle.config.ts).
- **Schema & Migrations:** Version-controlled under `src/db/schema/` and `src/db/migrations/`.

---

## 2. Current Connection Status (`DEC-012` Pending)

- Schema, Drizzle client (`getDb()`), and unit schema tests (`tests/unit/database-schema.test.ts`) are implemented and verified.
- Live Neon PostgreSQL credentials (`DATABASE_URL`) have **not** yet been provisioned in this environment (`DEC-012` pending). Accordingly, `pnpm db:migrate` has **not** been executed against a live database.

---

## 3. Migration Safety Rules

1. Never execute destructive resets or alter production data manually.
2. Always generate migrations via `pnpm db:generate` and review SQL before running `pnpm db:migrate`.
3. Use synthetic fixtures only (`src/db/fixtures/`) — never seed real personal data.
