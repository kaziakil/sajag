# SAJAG (সজাগ) — Database Implementation Backlog

| Field | Value |
| --- | --- |
| **Document ID** | `DB-IMPL-16` |

---

## Remaining Database Execution Tasks

1. Provision Neon PostgreSQL (`DATABASE_URL`, `DATABASE_URL_UNPOOLED`) per `DEC-012`.
2. Execute `pnpm db:migrate` against dev/staging Neon and verify `GET /api/v1/health/ready` returns `200 OK`.
3. Run live PostgreSQL integration tests (FK rejection, unique conflict, transaction rollback).
4. Obtain local legal counsel confirmation on statutory retention windows (*Act No. 63 of 2026*).
