# Institutional Dashboard Specification — SAJAG

- **Sprint 25 Decision:** **Deferred UI; API Usage Endpoint Implemented Instead.**
- **Rationale:** Per Prompt 81 Workstream G, building a dedicated multi-tenant institutional dashboard UI is unnecessary before the first sandbox integration pilot. Instead, `GET /api/partner/v1/usage` provides scoped quota and request telemetry, and `/developers` provides full integration documentation.
