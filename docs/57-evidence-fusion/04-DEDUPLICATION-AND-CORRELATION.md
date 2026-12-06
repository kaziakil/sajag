# 04 — Deduplication and Correlation

**Work Package:** `ST06-PH23-WP01`

`aggregator.ts` (`AGGREGATOR_VERSION`) and `runUnifiedDetectionFusion()` deduplicate repeated triggers within the same indicator family so correlated rule/ML signals do not artificially inflate risk into `likely_scam`.
