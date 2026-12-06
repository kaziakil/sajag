# Institutional Analytics Specification — SAJAG

- **Implemented Endpoint:** `GET /api/partner/v1/usage` returns partner-scoped `dailyQuota`, `totalRequests`, `succeededRequests`, `failedRequests`, and `lastRequestAt` per endpoint.
- **Privacy Guarantee:** Zero raw submitted messages, zero raw URLs, zero other-partner metrics, and zero individual-user submissions are exposed.
- **Interpretation Rule:** Request/verdict volume must **never** be equated with confirmed fraud incidence.
