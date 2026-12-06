# Database Integration and Migrations

## Schema Usage
The unified analysis backend reads from the `analysis_records` table (`analysisRecords` in `src/db/schema/analysis.ts`) established in Prompt 25 using Drizzle ORM.

## Repository Pattern (`src/server/repositories/analysis.ts`)
- `findAnalysisRecordById(id: string)` encapsulates the Drizzle query so route handlers do not couple directly to SQL or Drizzle query builders.
- No new schema migrations were required in Prompt 30 because `analysis_records` already models `id`, `inputType`, `status`, `verdictTier`, `confidenceScore`, `explanationBn`, `explanationEn`, `createdAt`, `updatedAt`, and `completedAt`.

## Environment Dependency (`DEC-012`)
Live persistence and retrieval require provisioning Neon PostgreSQL (`DATABASE_URL`). Until provisioned, `GET /api/v1/analysis/[id]/status` and `GET /api/v1/results/[id]` check `parseServerEnv().DATABASE_URL` and fail gracefully with `503 SERVICE_UNAVAILABLE`.
