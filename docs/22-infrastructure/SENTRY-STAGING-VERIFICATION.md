# SAJAG — Sentry Staging Verification

- **Status:** **Implemented & Locally Tested / Blocked on Sentry DSN**
- **Implementation (`src/server/logging/sentry.ts`):** `captureSafeException()` scrubs OTP/PIN/NID patterns and sensitive metadata keys, sets `environment` and `release`, and uses `AbortSignal.timeout(2000)`.
- **Local Test Evidence:** `directive-006-infra.test.ts` verified DSN parsing, `unconfigured_skipped`, and payload PII scrubbing.
- **Blocker:** `SENTRY_DSN` is `UNSET`; no live staging exception has been transmitted.
