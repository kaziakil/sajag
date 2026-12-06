# 06 — Message Pipeline Integration

**Work Package:** `ST06-PH19-WP01`

For `inputType: "message"`, `orchestrateAnalysis()` runs `preprocessMessage(payload.text)` (language detection, sensitive-data redaction, normalisation, structural features), then passes signals to `runUnifiedDetectionFusion()` and `assessVerdict()` with graceful fallback when optional ML is disabled/unavailable.
