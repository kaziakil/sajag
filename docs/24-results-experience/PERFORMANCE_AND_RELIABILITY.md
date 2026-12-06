# Performance and Reliability

## Characteristics
- Zero additional frontend runtime dependencies.
- `/results/[id]` uses `force-dynamic` server rendering with graceful degradation (`storage_unconfigured`, `not_found`, `invalid_id`) and `Cache-Control: no-store` on `/api/v1/results/[id]`.
