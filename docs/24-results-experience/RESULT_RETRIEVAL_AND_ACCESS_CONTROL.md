# Result Retrieval and Access Control

## Route (`/results/[id]` & `GET /api/v1/results/[id]`)
- Validates `id` strictly with `z.string().uuid()`.
- Supports anonymous access via unguessable UUID v4 identifiers without forcing login.
- Returns `Cache-Control: no-store` on API responses and reconstructs non-PII `VerdictAssessment` from `analysis_records` + `detection_signals` when `DATABASE_URL` is configured.
