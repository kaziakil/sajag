# 14 — Unified Analysis Integration

**Work Package:** `ST06-PH20-WP01`

`orchestrateAnalysis()` (`src/server/analysis/orchestrator.ts`) invokes `runUnifiedDetectionFusion()`, which runs `runRuleEngine()` on preprocessed message or URL output without duplicating preprocessing or generating verdicts inside the rule layer.
