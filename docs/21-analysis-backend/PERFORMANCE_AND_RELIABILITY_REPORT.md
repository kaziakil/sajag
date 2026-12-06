# Performance and Reliability Report

## Observed Latency
- `orchestrateAnalysis` executes in **< 5 ms** (typically 0.1–4 ms in unit tests) for both message and URL preprocessing without external network I/O.
- Zero external `fetch()` calls during submission orchestration eliminates third-party latency and timeout risk.

## Reliability Safeguards
- **Strict State Machine**: `assertValidTransition` guarantees deterministic lifecycle states.
- **Graceful Degradation**: Missing `DATABASE_URL` yields `503 SERVICE_UNAVAILABLE` on status/results endpoints rather than unhandled exceptions; missing Redis falls back cleanly in rate limiting.
- **No-Store Caching**: `Cache-Control: no-store` prevents stale proxy/CDN responses for dynamic analysis endpoints.
