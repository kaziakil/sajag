# SAJAG (সজাগ) — API Documentation & OpenAPI Strategy

| Field | Value |
| --- | --- |
| **Document ID** | `BE-16` |

---

## Documentation Alignment

- **Operational Now:** `GET /api/v1/health`, `GET /api/v1/health/ready`.
- **Planned (Not Yet Operational):** `/api/v1/analyze/message`, `/api/v1/analyze/url`, `/api/v1/reports`, `/api/v1/feedback`, `/api/v1/intelligence`.
- **OpenAPI Strategy:** Generate OpenAPI 3.1 spec directly from Zod schemas in `src/lib/validation/` once Stage 5 feature endpoints are implemented so docs never drift from code.
