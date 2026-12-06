# 08 — Analysis Database Integration

**Work Package:** `ST06-PH19-WP01`  
**Implementation:** [src/server/repositories/analysis.ts](../../src/server/repositories/analysis.ts)

`saveAnalysisAssessment()` persists minimal assessment metadata (`analysisRecords`) and signal codes (`detectionSignals`) when `DATABASE_URL` is configured, and **never** persists raw submitted messages, raw URLs, or credentials. Live Neon Postgres execution remains pending `DEC-012`.
