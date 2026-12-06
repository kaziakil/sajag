# 07 — Partner API Specification (Proposed Interfaces — Pending Approval)

| Proposed Endpoint | Required Scope | Purpose | Notes |
|---|---|---|---|
| `POST /api/v1/partner/check/message` | `check:message` | Analyse submitted text | Reuses `orchestrateAnalysis` |
| `POST /api/v1/partner/check/url` | `check:url` | Analyse submitted URL | SSRF guards enforced |
| `GET /api/v1/partner/intelligence/indicators` | `intel:read` | Fetch verified active indicators | Excludes expired/revoked |
| `GET /api/v1/partner/intelligence/alerts` | `intel:read` | Fetch approved public alerts | Paginated, rate-limited |
| `POST /api/v1/partner/intelligence/contributions` | `intel:contribute` | Submit candidate indicator | Requires provenance; candidate-only |
| `GET /api/v1/partner/usage` | `intel:read` | Partner quota & audit summary | Isolated to caller `partnerId` |
