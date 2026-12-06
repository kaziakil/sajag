# API Contract Specification — Unified Analysis Backend

## Endpoints

### 1. `POST /api/v1/analyze/message`
- **Request Body**: `{ text: string, locale?: "bn" | "en" }` (validated via `messageAnalysisSchema`).
- **Current Response (`501 Not Implemented`)**:
  ```json
  {
    "ok": false,
    "error": {
      "code": "DETECTION_ENGINE_PENDING",
      "message": "...",
      "details": {
        "analysisId": "<uuid>",
        "correlationId": "<uuid>",
        "lifecycleState": "awaiting_engine",
        "engineStatus": "pending_integration",
        "processingTimeMs": 1.2
      }
    }
  }
  ```
- **Error Responses**: `400 VALIDATION_ERROR`, `429 RATE_LIMITED`.

### 2. `POST /api/v1/analyze/url`
- **Request Body**: `{ url: string, locale?: "bn" | "en" }` (validated via `urlAnalysisSchema` + `preprocessUrl` SSRF/scheme guard).
- **Current Response (`501 Not Implemented`)**: Same structured envelope with `analysisId`, `correlationId`, `lifecycleState: "awaiting_engine"`, and `engineStatus: "pending_integration"`.
- **Error Responses**: `400 VALIDATION_ERROR` (including private/loopback IPv4/IPv6 or non-HTTP(S) schemes), `429 RATE_LIMITED`.

### 3. `GET /api/v1/analysis/[id]/status`
- **Path Parameter**: `id` (must be valid UUID v4; otherwise `400 VALIDATION_ERROR`).
- **Behavior**:
  - `503 SERVICE_UNAVAILABLE` if `DATABASE_URL` is not configured.
  - `404 NOT_FOUND` if `findAnalysisRecordById(id)` returns `null`.
  - `200 OK` with `{ id, inputType, status, verdictTier, createdAt, updatedAt }` when present.

### 4. `GET /api/v1/results/[id]`
- **Path Parameter**: `id` (must be valid UUID v4; otherwise `400 VALIDATION_ERROR`).
- **Behavior**:
  - `503 SERVICE_UNAVAILABLE` if `DATABASE_URL` is not configured.
  - `404 NOT_FOUND` if `findAnalysisRecordById(id)` returns `null`.
  - `200 OK` with `{ id, inputType, status, verdictTier, confidenceScore, explanationBn, explanationEn, createdAt, completedAt }` when present.

## Headers
- All endpoints set `Cache-Control: no-store` via `apiSuccess` and `apiError`.
