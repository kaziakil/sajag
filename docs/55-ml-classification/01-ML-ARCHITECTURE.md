# 01 — ML Architecture

**Work Package:** `ST06-PH21-WP01`

SAJAG separates offline Python experimentation (`ml/scripts/`) from the TypeScript runtime (`src/server/ml/` and `POST /api/internal/ml/classify`). The ML classifier acts strictly as a supporting evidence signal inside `runUnifiedDetectionFusion()` — never issuing final verdicts independently and failing safely to `disabled` / `unavailable` without degrading rule-based detection.
