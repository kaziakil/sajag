# Analysis Orchestrator Implementation

## Module
`src/server/analysis/orchestrator.ts`

## Types
- `AnalysisInputPayload`: Discriminated union supporting `inputType: "message"` (`text`, `clientIdentifier`) and `inputType: "url"` (`originalUrl`, `canonicalUrl`, `clientIdentifier`).
- `OrchestratedAnalysisResult`: Returns `analysisId`, `correlationId`, `inputType`, `lifecycleState`, `processingTimeMs`, and `engineStatus: "pending_integration"`.

## Execution Flow
1. Generate `analysisId` and `correlationId` with `randomUUID()`.
2. Initialize `state = "received"` and transition to `"validating"` via `assertValidTransition`.
3. Enforce rate limit via `checkRateLimit(policy, payload.clientIdentifier)` (`"analyze_message"` or `"analyze_url"`). Throws `AppError("RATE_LIMITED", ..., 429)` if exceeded.
4. Transition `"validating"` -> `"preprocessing"`.
5. Run modality-specific preprocessing:
   - `"message"`: calls `preprocessMessage(payload.text)` (Unicode NFC, Bangla/Banglish/English detection, PII redaction).
   - `"url"`: calls `preprocessUrl(payload.originalUrl)` (canonicalization, scheme/host inspection, shortener check, sensitive query parameter count).
6. Transition `"preprocessing"` -> `"awaiting_engine"`.
7. Emit non-PII structured log via `logEvent("info", ...)` with `correlationId`, `inputType`, `processingTimeMs`, and safe metadata only.
8. Return `OrchestratedAnalysisResult`.
