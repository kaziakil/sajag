# 06 — Privacy-Safe Logging (`src/server/logging/logger.ts`)

`redactLogMetadata` recursively masks `otp`, `pin`, `password`, `token`, `secret`, `authorization`, `database_url`, `rawtext`, `rawurl`, `url`, `cookie`, `session`, `email`, `phone`, `description`, `content`, and `text` as `[REDACTED]`. Verified by `tests/unit/operations-observability.test.ts`.
