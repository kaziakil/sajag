# 12 — Rate Limiting and Abuse Prevention

**Work Package:** `ST06-PH19-WP01`  
**Implementation:** `src/server/rate-limit/limiter.ts` (`checkRateLimit`)

`orchestrateAnalysis()` enforces `analyze_message` and `analyze_url` policies per `clientIdentifier`, throwing `AppError("RATE_LIMITED", ..., 429)` when exceeded. Production Redis backing via Upstash remains pending `DEC-012`.
