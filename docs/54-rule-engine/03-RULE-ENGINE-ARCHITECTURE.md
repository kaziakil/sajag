# 03 — Rule Engine Architecture

**Work Package:** `ST06-PH20-WP01`  
**Location:** `src/server/detection/`

- `types.ts`: Shared `DetectionRule`, `DetectionInputType`, and evidence interfaces.
- `rules-message.ts` & `rules-url.ts`: Independent, deterministic, synchronous rule definitions.
- `signals.ts`: Bangla, Banglish, and English phrase/signal matchers.
- `registry.ts`: Centralised rule registry with RBAC-gated activation (`admin` / `system_operator`) and audit trail.
- `engine.ts` & `aggregator.ts`: Deterministic execution (`runRuleEngine`) and evidence deduplication/aggregation, feeding `runUnifiedDetectionFusion()` and `assessVerdict()`.
