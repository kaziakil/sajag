# SAJAG (সজাগ) — Database Performance Assessment

| Field | Value |
| --- | --- |
| **Document ID** | `DB-IMPL-15` |

---

## Readiness & Deferred Scaling

- Targeted indexes (`idx_verified_indicators`, `idx_reports_status_created`, `idx_analysis_created_verdict`) cover primary MVP lookup patterns without over-indexing.
- Partitioning, read replicas, and materialised views are intentionally deferred until production query metrics justify them.
- Live PostgreSQL query-plan benchmarks are pending `DATABASE_URL` provisioning.
