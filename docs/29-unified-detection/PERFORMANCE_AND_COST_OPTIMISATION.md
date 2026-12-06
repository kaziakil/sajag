# Performance and Cost Optimisation

## Characteristics
- Deterministic preprocessing + rules + in-memory verified intel matching completes in `< 5 ms`.
- ML inference is skipped (`disabled`) with zero network calls when no production model is approved, eliminating unnecessary inference latency and cost.
- `Cache-Control: no-store` prevents proxy caching of dynamic analysis results.
