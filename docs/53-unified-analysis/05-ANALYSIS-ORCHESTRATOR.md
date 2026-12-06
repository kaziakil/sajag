# 05 — Analysis Orchestrator

**Work Package:** `ST06-PH19-WP01`  
**Implementation:** [src/server/analysis/orchestrator.ts](../../src/server/analysis/orchestrator.ts)

`orchestrateAnalysis(payload)` generates `analysisId` and `correlationId`, checks rate limits (`checkRateLimit`), executes the domain-specific preprocessor (`preprocessMessage` or `preprocessUrl`), runs `runUnifiedDetectionFusion()`, invokes `assessVerdict()`, calls `saveAnalysisAssessment()`, and emits non-PII `logEvent()` telemetry.
