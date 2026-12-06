# Analysis Result Management

## Repository Layer (`src/server/repositories/analysis.ts`)
- `findAnalysisRecordById(id: string)` queries `analysisRecords` via Drizzle ORM (`getDb()`) using `eq(analysisRecords.id, id)`.
- Returns `null` when no record matches.

## Retrieval Endpoints
- `GET /api/v1/analysis/[id]/status`: Returns lightweight lifecycle metadata (`id`, `inputType`, `status`, `verdictTier`, `createdAt`, `updatedAt`).
- `GET /api/v1/results/[id]`: Returns full verdict and bilingual explanations (`explanationBn`, `explanationEn`, `confidenceScore`, `completedAt`) when available.

## Graceful Degradation
When `DATABASE_URL` is not configured in the environment, both endpoints validate the UUID first (`400 VALIDATION_ERROR` on invalid ID) and return `503 SERVICE_UNAVAILABLE` rather than crashing or returning mock results.
