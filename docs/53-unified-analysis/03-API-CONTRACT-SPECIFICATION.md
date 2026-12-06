# 03 — API Contract Specification

**Work Package:** `ST06-PH19-WP01`

- `POST /api/v1/analyze/message`: Accepts `{ text }` (`messageInputSchema`, `10–2,000` chars); returns `apiSuccess(assessment, 200)` or `apiError(...)`.
- `POST /api/v1/analyze/url`: Accepts `{ url }` (`urlInputSchema`, `http`/`https`, SSRF-guarded); returns `apiSuccess(assessment, 200)` or `apiError(...)`.
- `GET /api/v1/results/{id}`: Validates UUID (`400`), checks `DATABASE_URL` (`503` if unconfigured), retrieves record (`404` if missing), returns safe summary metadata.
- `GET /api/v1/analysis/{id}/status`: Validates UUID (`400`), checks `DATABASE_URL` (`503` if unconfigured), returns `{ analysisId, inputType, lifecycleState, createdAt }`.
