# 02 — Unified Analysis Architecture

**Work Package:** `ST06-PH19-WP01`

SAJAG uses a clean modular monolith: thin Next.js API Route Handlers validate payloads with Zod, invoke `orchestrateAnalysis()` (`src/server/analysis/orchestrator.ts`), which coordinates rate limiting, specialised `preprocessMessage()` or `preprocessUrl()` pipelines, `runUnifiedDetectionFusion()`, `assessVerdict()`, `saveAnalysisAssessment()`, and structured non-PII logging.
