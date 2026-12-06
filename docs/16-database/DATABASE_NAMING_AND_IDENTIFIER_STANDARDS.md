# SAJAG (সজাগ) — Database Naming & Identifier Standards

| Field | Value |
| --- | --- |
| **Document ID** | `DB-IMPL-07` |

---

## Conventions

- **Tables & Columns:** `snake_case` in PostgreSQL (`analysis_records`, `created_at`), `camelCase` in Drizzle TypeScript (`analysisRecords`, `createdAt`).
- **Primary Keys:** Random `UUID` (`gen_random_uuid()`) to prevent sequential enumeration.
- **Indexes & Constraints:** Prefixed `pk_`, `uq_`, `idx_`, `chk_`.
