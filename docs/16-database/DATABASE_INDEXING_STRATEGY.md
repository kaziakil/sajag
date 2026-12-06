# SAJAG (সজাগ) — Database Indexing Strategy

| Field | Value |
| --- | --- |
| **Document ID** | `DB-IMPL-06` |

---

## Implemented Indexes

- `uq_indicator_type_val` (unique): `(indicator_type, normalised_value)` — prevents duplicate IOCs.
- `idx_verified_indicators` (partial `WHERE status = 'verified'`): `(indicator_type, last_reviewed_at)` — fast public/API verified-only lookup.
- `idx_indicators_expires_at`: `(expires_at)` — scheduled indicator expiry sweeps.
- `idx_reports_status_created`: `(status, created_at)` — moderation queue filtering.
- `idx_analysis_created_verdict`: `(created_at, verdict)` — aggregated verdict distribution metrics.
- `idx_moderation_target`, `idx_audit_actor_created`, `idx_audit_resource` — audit trail queries.
