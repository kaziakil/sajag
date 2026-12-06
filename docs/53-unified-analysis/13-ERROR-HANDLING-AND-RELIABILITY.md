# 13 — Error Handling and Reliability

**Work Package:** `ST06-PH19-WP01`  
**Implementation:** `src/server/errors/app-error.ts` (`AppError`, `toSafeErrorResponse`)

Route handlers catch thrown errors and delegate to `toSafeErrorResponse(err)`, mapping domain/rate-limit/validation errors to safe HTTP status codes (`400`, `415`, `429`, `500`, `503`) without leaking stack traces or database credentials.
