# SAJAG (সজাগ) — Database Infrastructure (Neon + Drizzle ORM)

Documents the database connectivity layer, migration workflow, and setup prerequisites.

---

## 1. Stack & Configuration

- **Database:** Neon Serverless PostgreSQL
- **ORM & Driver:** `drizzle-orm` + `@neondatabase/serverless` (HTTP driver for stateless Vercel Functions)
- **Migration Tool:** `drizzle-kit` configured via `drizzle.config.ts`
- **Client Location:** `src/db/index.ts` (protected with `import "server-only"`)
- **Schema Barrel:** `src/db/schema/index.ts` *(intentionally empty until Stage 3/4 schema approval at Gate G1)*

---

## 2. Migration Conventions

- Generate SQL migrations: `pnpm db:generate` (outputs to `src/db/migrations/`)
- Apply migrations: `pnpm db:migrate`
- All migrations must be version-controlled in Git and reviewed before merging to `main`.
- Never run destructive migrations against Production without Neon snapshots/PITR verification.

---

## 3. Local & Remote Setup Prerequisites

1. Provision a Neon PostgreSQL project (co-located with Vercel function region, `DEC-011`).
2. Create separate branches/databases for **Development**, **Preview**, and **Production**.
3. Set `DATABASE_URL` in `.env.local` (for local) and in Vercel Environment Variables (for Preview/Production).
4. Current Status: Configuration structure is complete; live connectivity awaits Neon project provisioning and `DATABASE_URL`.
