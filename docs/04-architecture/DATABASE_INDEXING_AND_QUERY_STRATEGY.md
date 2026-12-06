# SAJAG (সজাগ) — Database Indexing & Query Strategy

**Date:** 2026-12-06

---

| Query Pattern | Table | Recommended Index |
| :--- | :--- | :--- |
| Lookup indicator by type & value | `threat_indicators` | **Unique B-tree:** `(indicator_type, normalised_value)` |
| Public verified directory & active checks | `threat_indicators` | **Partial B-tree:** `(indicator_type, last_reviewed_at DESC) WHERE status = 'verified'` |
| Expiration cron job | `threat_indicators` | **Partial B-tree:** `(expires_at) WHERE status = 'verified'` |
| Pending moderation queue | `scam_reports` | **Composite B-tree:** `(status, created_at ASC)` |
| Evidence lookup by analysis | `detection_signals` | **B-tree:** `(analysis_id)` |
| Audit trail by target or actor | `audit_logs` | **Composite B-tree:** `(resource_type, resource_id, created_at DESC)` |

- Avoid speculative GIN/full-text indexes until `/intelligence` search volume warrants `pg_trgm` or `tsvector`.
