# Reliability and Failure Recovery

## 1. Verified Failure Modes
- **ML Inference Disabled / Unavailable (`tests/unit/ml-pipeline.test.ts`, `tests/unit/unified-fusion.test.ts`):** Rule-based detection and fusion continue operating without crashing; component failure degrades conservatively rather than producing false clean verdicts.
- **Unconfigured `DATABASE_URL`:** Health readiness and result storage endpoints return safe structured `503` responses without leaking stack traces; dashboard and reporting fall back cleanly in test/local mode.
- **Offline Mobile State:** Android app surfaces explicit Bangla/English offline notices and serves only `public:` cached awareness/alert content.
