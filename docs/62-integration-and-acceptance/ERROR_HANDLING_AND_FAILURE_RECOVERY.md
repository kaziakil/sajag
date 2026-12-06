# Error Handling and Failure Recovery

- Missing `DATABASE_URL` returns explicit `503 SERVICE_UNAVAILABLE` on `/api/v1/health/ready`, `/api/v1/results/[id]`, `/api/v1/analysis/[id]/status`, and `/api/v1/feedback` — never faking healthy storage.
- Failed or incomplete analysis components route to `cant_tell` — never `no_red_flags_found`.
- `toSafeErrorResponse()` omits stack traces and credentials.
