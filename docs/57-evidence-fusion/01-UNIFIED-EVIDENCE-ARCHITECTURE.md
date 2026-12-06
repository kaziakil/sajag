# 01 — Unified Evidence Architecture

**Work Package:** `ST06-PH23-WP01`  
**Implementation:** [src/server/fusion/engine.ts](../../src/server/fusion/engine.ts) & [src/server/fusion/types.ts](../../src/server/fusion/types.ts)

`runUnifiedDetectionFusion()` transforms outputs from `runRuleEngine()`, `ThreatIntelligenceService`, and `classifyWithMlService()` into canonical `UnifiedEvidenceItem` records while preserving source component, version, provenance, timestamps, and limitations.
