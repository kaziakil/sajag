# 31 — Operations Test Plan (`tests/unit/operations-observability.test.ts`)

- **Executed & Verified:**
  1. Privacy-safe log redaction (`rawText`, `rawUrl`, `cookie`, `email`, `otp`, `phone`).
  2. SLO availability, p95 latency, `errorBudgetBreached`, `cantTellSurgeAlert`, and `mlFallbacks` tracking.
  3. `/api/v1/health`, `/api/v1/health/ready`, and `/api/v1/status` (`no-store`).
- **Pending Live Infra (`DEC-012`):** Staging outage/failover drill and Sentry alert-routing verification.
