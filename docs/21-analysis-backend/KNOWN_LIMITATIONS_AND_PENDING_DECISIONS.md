# Known Limitations and Pending Decisions

## Current Limitations
1. **Detection Engine Pending (`DEC-049`)**: `POST /api/v1/analyze/message` and `POST /api/v1/analyze/url` return `501 DETECTION_ENGINE_PENDING` (`lifecycleState: "awaiting_engine"`) until Stage A rule-based detection is implemented.
2. **Database & Redis Unprovisioned (`DEC-012`)**: Without `DATABASE_URL`, `GET /api/v1/analysis/[id]/status` and `GET /api/v1/results/[id]` return `503 SERVICE_UNAVAILABLE` after UUID validation.
3. **Synchronous-First Execution (`DEC-048`)**: Heavy async queue workers (`queued` -> `processing`) are modeled in `AnalysisLifecycleState` but not yet wired to a background job runner.

## Pending Decisions
- Provision Neon PostgreSQL and Upstash Redis (`DEC-012`).
- Implement Stage A Rule-Based Scam Detection Engine & Verdict Generator.
