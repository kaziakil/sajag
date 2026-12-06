# SAJAG (সজাগ) — Migration History & Recovery Guide

| Field | Value |
| --- | --- |
| **Document ID** | `DB-IMPL-12` |

---

## Migration History

| Migration | Status | Notes |
| :--- | :--- | :--- |
| `src/db/migrations/0000_stale_jamie_braddock.sql` | **Generated (Not Yet Applied)** | Clean 15-table baseline schema (`15` tables, enums, indexes, FKs, checks). |

## Recovery & Safety Rules

- Never reset a shared or production database.
- Execution (`pnpm db:migrate`) awaits Neon `DATABASE_URL` provisioning (`DEC-012`) and owner approval.
- On failed production migration: halt writes, inspect Neon branch/PITR snapshot, and apply forward compensating SQL.
