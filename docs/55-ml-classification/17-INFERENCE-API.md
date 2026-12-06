# 17 — Inference API

**Work Package:** `ST06-PH21-WP01`  
**Route:** `POST /api/internal/ml/classify` ([src/app/api/internal/ml/classify/route.ts](../../src/app/api/internal/ml/classify/route.ts))

Requires `ML_INFERENCE_TOKEN` bearer auth or `admin`/`system_operator` session (`401`), validates `mlClassificationRequestSchema` (`400`), and returns `503 SERVICE_UNAVAILABLE` cleanly when no approved production model is active.
