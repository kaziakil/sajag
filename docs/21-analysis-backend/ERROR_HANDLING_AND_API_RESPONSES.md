# Error Handling and API Responses

## Standardized Envelope (`src/lib/validation/api.ts`)
- Success: `apiSuccess(data, status)` -> `{ ok: true, data }` with `Cache-Control: no-store`.
- Error: `apiError(code, message, status, details)` -> `{ ok: false, error: { code, message, details? } }` with `Cache-Control: no-store`.

## Safe Error Mapping
- Route handlers catch exceptions via `toSafeErrorResponse(err)` (`src/server/errors/app-error.ts`), preventing stack traces or internal DB/env details from leaking to clients.
- Known error codes in the unified analysis backend:
  - `400 VALIDATION_ERROR`: Malformed JSON, Zod validation failure, invalid UUID, or SSRF-blocked URL.
  - `404 NOT_FOUND`: Analysis record ID does not exist.
  - `429 RATE_LIMITED`: Submission rate limit exceeded.
  - `501 DETECTION_ENGINE_PENDING`: Honest placeholder status until Stage A detection engine is wired.
  - `503 SERVICE_UNAVAILABLE`: `DATABASE_URL` not configured for status/results lookup.
