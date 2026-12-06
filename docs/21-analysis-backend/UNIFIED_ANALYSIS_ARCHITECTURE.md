# Unified Analysis Architecture — SAJAG

## Purpose
This document defines SAJAG's unified analysis backend architecture connecting the message checker (Prompt 27), text preprocessing pipeline (Prompt 28), and URL checker (Prompt 29) through a single orchestration and lifecycle management layer.

## Architectural Layers
1. **API Boundary (`src/app/api/v1/analyze/{message,url}/route.ts`, `analysis/[id]/status/route.ts`, `results/[id]/route.ts`)**:
   - Enforces Zod schema validation, HTTP method constraints, `Cache-Control: no-store`, and safe error mapping (`toSafeErrorResponse`).
2. **Unified Analysis Orchestrator (`src/server/analysis/orchestrator.ts`)**:
   - Entrypoint `orchestrateAnalysis(payload: AnalysisInputPayload)`.
   - Generates `analysisId` and `correlationId` (`crypto.randomUUID()`).
   - Drives lifecycle transitions (`received` -> `validating` -> `preprocessing` -> `awaiting_engine`).
   - Invokes rate limiting (`checkRateLimit`) and modality-specific preprocessing (`preprocessMessage` or `preprocessUrl`).
3. **Lifecycle State Machine (`src/server/analysis/lifecycle.ts`)**:
   - Enforces valid state transitions via `canTransition` and `assertValidTransition`.
4. **Repository & Persistence Boundary (`src/server/repositories/analysis.ts`)**:
   - Provides Drizzle ORM read access (`findAnalysisRecordById`) for status and result endpoints while keeping raw PII out of unapproved persistence paths.
5. **Detection Engine Boundary (Future Stage A)**:
   - Decoupled from orchestration. Currently returns `engineStatus: "pending_integration"` and `501 DETECTION_ENGINE_PENDING` so no fabricated verdicts are emitted.

## Key Invariants
- No outbound `fetch()` or network requests to submitted URLs (zero-SSRF guarantee).
- No raw message text or raw URLs in structured logs (`logEvent` logs metadata only).
- All responses carry `Cache-Control: no-store`.
