# ML Inference API

## Endpoint (`POST /api/internal/ml/classify`)
Protected by `ML_INFERENCE_TOKEN` or `admin`/`system_operator` session (`401` otherwise). Validates `mlClassificationRequestSchema` (`400`) and returns `503 SERVICE_UNAVAILABLE` while no approved production model is active.
