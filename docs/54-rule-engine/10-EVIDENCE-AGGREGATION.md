# 10 — Evidence Aggregation

**Work Package:** `ST06-PH20-WP01`  
**Implementation:** [src/server/detection/aggregator.ts](../../src/server/detection/aggregator.ts)

Deduplicates repeated signals within the same indicator family, preserves independent evidence and contradictory/benign context, keeps severity separate from reliability, and passes aggregated output to `runUnifiedDetectionFusion()` and `assessVerdict()`.
