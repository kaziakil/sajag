# 13 — Unified Detection Integration

**Work Package:** `ST06-PH22-WP01`

`runUnifiedDetectionFusion()` (`src/server/fusion/engine.ts`) queries `ThreatIntelligenceService` and fuses verified intelligence evidence with rule-engine and ML signals. Threat intelligence never independently issues final user-facing verdicts.
