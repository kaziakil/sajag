# SAJAG (সজাগ) — Backend Architecture Decision Log

| Field | Value |
| --- | --- |
| **Document ID** | `BE-18` |

---

## Decisions Recorded (`DEC-042`–`DEC-044`)

| ID | Topic | Decision | Rationale | Status |
| :--- | :--- | :--- | :--- | :--- |
| **`DEC-042`** | Initial Drizzle Schema Scope | Implement `analysis_records`, `threat_indicators`, and `audit_logs` + `0000_equal_sauron.sql` first; add reporting/feedback/auth tables in Stage 5 feature tasks. | Avoids premature tables while proving Drizzle migration workflow (`pnpm db:generate`). | **Proposed** |
| **`DEC-043`** | Upstash REST Rate Limiter | Use Upstash Redis REST API (`fetch`) with `unconfigured_bypass` fallback in local dev/test. | Zero extra SDK dependencies, edge/serverless compatible, safe local dev. | **Proposed** |
| **`DEC-044`** | `/api/v1/health/ready` Semantics | Return `503 SERVICE_UNAVAILABLE` when `DATABASE_URL` is unconfigured/unreachable without leaking credentials. | Accurate Kubernetes/Vercel readiness signal with strict secret hygiene. | **Proposed** |
