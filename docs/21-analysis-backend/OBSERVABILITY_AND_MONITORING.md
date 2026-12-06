# Observability and Monitoring

## Correlation & Tracing
- Every orchestrated request receives a unique `analysisId` and `correlationId` (`crypto.randomUUID()`).
- Both IDs are returned in the `501 DETECTION_ENGINE_PENDING` `details` payload so client bug reports or future telemetry can correlate frontend attempts with server logs without storing user input.

## Structured Logging (`src/server/logging/logger.ts`)
- `logEvent("info", ...)` emits JSON-structured events containing:
  - `timestamp`, `level`, `message`, `correlationId`, `inputType`, `processingTimeMs`.
  - Message metadata: `language`, `charLength`, `redactedCount`.
  - URL metadata: `scheme`, `isKnownShortener`, `sensitiveParamCount`.
- Strictly excludes raw message strings, raw URLs, IP addresses, and auth cookies.
