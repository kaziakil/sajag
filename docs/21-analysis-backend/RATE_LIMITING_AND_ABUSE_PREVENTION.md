# Rate Limiting and Abuse Prevention

## Policy Enforcement
`orchestrateAnalysis` invokes `checkRateLimit(policy, payload.clientIdentifier)` (`src/server/rate-limit/limiter.ts`) during the `validating` lifecycle phase:
- `"analyze_message"` for message submissions.
- `"analyze_url"` for URL submissions.

## Behavior
- When Upstash Redis (`UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`) is configured, sliding-window rate limits are enforced globally across serverless instances.
- When Redis is not provisioned locally, the limiter falls back safely without crashing.
- Exceeding the limit throws `AppError("RATE_LIMITED", ..., 429)`, mapped cleanly by `toSafeErrorResponse`.
