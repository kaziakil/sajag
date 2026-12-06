# SAJAG (সজাগ) — Drizzle Schema & Migration Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `BE-05` |
| **Migration Generated** | `src/db/migrations/0000_equal_sauron.sql` |

---

## Initial Foundational Schema

- **`analysis_records` (`src/db/schema/analysis.ts`):** `id` (`uuid`), `input_type`, `detected_lang`, `verdict` (`verdict_type` enum), `model_version`, `latency_ms`, `created_at` (`timestamptz`). Stores **zero** raw submitted text.
- **`threat_indicators` (`src/db/schema/intelligence.ts`):** `id`, `indicator_type`, `normalised_value`, `status` (`indicator_status` 7-state enum), `last_reviewed_at`, `expires_at`, `created_at`, unique index `uq_indicator_type_val`, partial index `idx_verified_indicators`.
- **`audit_logs` (`src/db/schema/audit.ts`):** Append-only moderation & staff audit records.
- **Migration Verification:** `pnpm db:generate` succeeded locally (`0` errors). Execution (`pnpm db:migrate`) is deferred until Neon `DATABASE_URL` is provisioned and owner-approved.
- **Rollback Procedure:** Never run destructive `DROP` on shared DBs; create forward compensating SQL migrations or restore Neon point-in-time branch snapshot.
