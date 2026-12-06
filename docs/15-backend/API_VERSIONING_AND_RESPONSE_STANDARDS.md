# SAJAG (সজাগ) — API Versioning & Response Standards

| Field | Value |
| --- | --- |
| **Document ID** | `BE-06` |
| **Files** | `src/lib/validation/api.ts`, `src/app/api/v1/health/` |

---

## `/api/v1/` Conventions

- **Envelope (`apiSuccess` / `apiError`):** `{ "ok": true, "data": ... }` and `{ "ok": false, "error": { "code", "message", "details"? } }`, setting `Cache-Control: no-store` on dynamic/private responses.
- **Implemented Infrastructure Endpoints:**
  - `GET /api/v1/health` → `200 OK` (safe service metadata, no secrets).
  - `GET /api/v1/health/ready` → `200 OK` when DB reachable, `503` when unconfigured/unreachable.
- **Future Contracts Preserved:** `/api/v1/analyze/message`, `/api/v1/analyze/url`, `/api/v1/reports`, `/api/v1/feedback`, `/api/v1/intelligence`.
