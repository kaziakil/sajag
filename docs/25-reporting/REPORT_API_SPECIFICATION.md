# Report API Specification

## Endpoints
1. `POST /api/v1/reports`: Validates JSON (`415` non-JSON, `400` Zod error), rate-limits (`429`, 5/5min), redacts & persists inside `db.transaction` (`201 Created`, or `503 DATABASE_ERROR` if `DATABASE_URL` unconfigured).
2. `GET /api/v1/reports/[id]/status`: Validates UUID (`400`), returns `{ reportId, category, status, createdAt, updatedAt }` (`200` / `404` / `503`), never exposing `redactedContent` or internal moderation notes.
