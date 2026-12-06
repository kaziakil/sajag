# Report API Contracts

- `POST /api/v1/reports` (`src/app/api/v1/reports/route.ts`): Validates `reportSubmissionSchema`, runs `prepareSanitisedReport()`, enforces rate limits, returns `{ reportId, status, redactedCount, createdAt }`.
- `GET /api/v1/reports/[id]/status` (`src/app/api/v1/reports/[id]/status/route.ts`): Validates UUID and returns safe non-PII status metadata.
