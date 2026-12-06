# SAJAG (সজাগ) — Backend Error Handling & Logging

| Field | Value |
| --- | --- |
| **Document ID** | `BE-11` |
| **Files** | `src/server/errors/app-error.ts`, `src/server/logging/logger.ts` |

---

## Error Categories & PII-Safe Logging

- `AppError` maps 8 canonical categories (`VALIDATION_ERROR`, `AUTHENTICATION_ERROR`, `AUTHORISATION_ERROR`, `NOT_FOUND`, `RATE_LIMITED`, `DATABASE_ERROR`, `EXTERNAL_SERVICE_ERROR`, `INTERNAL_ERROR`) to appropriate HTTP codes (`400`–`503`).
- `toSafeErrorResponse()` ensures internal stack traces are never exposed to clients.
- `logEvent()` outputs structured JSON and passes metadata through `redactLogMetadata()` (automatically masking `otp`, `pin`, `password`, `token`, `secret`, `authorization`, `database_url`, `rawText`, `content`, `text`).
