# 18 — Unified Detection Integration

**Work Package:** `ST06-PH21-WP01`  
**Implementation:** `src/server/fusion/engine.ts`

When ML is disabled or unavailable, `runUnifiedDetectionFusion()` preserves deterministic rule-based and verified threat-intelligence evidence cleanly without fabricating predictions or degrading into `"No red flags found"` (verified in `tests/unit/ml-pipeline.test.ts`).
