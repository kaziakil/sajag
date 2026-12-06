# Known Limitations and Pending Decisions

## Limitations
1. **Persisted `/results/[id]` Lookup Requires `DATABASE_URL` (`DEC-012`):** Without Neon PostgreSQL provisioned, `/results/[id]` displays `storage_unconfigured` and directs users to run a fresh check.
2. **Async Polling UI:** Currently `/check/message` and `/check/url` return synchronous `200 OK` assessments; async job polling (`GET /api/v1/analysis/[id]/status`) will be wired when heavy ML workers are introduced.
