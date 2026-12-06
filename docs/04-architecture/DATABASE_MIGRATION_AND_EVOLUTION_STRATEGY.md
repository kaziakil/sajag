# SAJAG (সজাগ) — Database Migration & Evolution Strategy

**Date:** 2026-12-06

---

1. **Generation & Naming:** Generate SQL via `pnpm db:generate` (`src/db/migrations/`), reviewed in PRs before merge.
2. **Expand-and-Contract:** For breaking schema changes (renames, type changes, drops), add new nullable columns → dual-write/backfill → switch reads → drop legacy columns in a subsequent release so Vercel zero-downtime rollbacks stay compatible.
3. **Environment Promotion:** Local test → Neon Preview branch validation → Production pre-migration snapshot/PITR check → explicit **Project Owner approval** → `pnpm db:migrate`.
