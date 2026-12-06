# Partner API Contracts — SAJAG (`/api/partner/v1/*`)

| Endpoint | Method | Scope | Request / Params | Response / Error Codes |
| :--- | :---: | :--- | :--- | :--- |
| `/api/partner/v1/analyze/message` | `POST` | `check:message` | JSON `{ text }`, `Idempotency-Key` | `200` (`sandbox: true`, 4-verdict `assessment`), `400`, `401`, `403`, `415`, `429` |
| `/api/partner/v1/analyze/url` | `POST` | `check:url` | JSON `{ url }`, `Idempotency-Key` | `200` (`sandbox: true`, 4-verdict `assessment`), `400`, `401`, `403`, `415`, `429` |
| `/api/partner/v1/results/[id]` | `GET` | `check:message` | Path `id` | `200` (partner-owned), `401`, `404` (cross-partner/missing) |
| `/api/partner/v1/usage` | `GET` | `check:message` | Auth Bearer | `200` (`dailyQuota`, endpoint counts), `401` |
| `/api/partner/v1/intelligence/feed` | `GET` | `intel:read` | Auth Bearer | `200` (`synthetic: true`, `sandbox-feed-v1`), `401`, `403` |
