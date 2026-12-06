# Async Processing Decision

## Decision (`DEC-048`)
Adopt a **hybrid-ready synchronous-first orchestration model** in `orchestrateAnalysis`:
1. Fast deterministic preprocessing (`preprocessMessage`, `preprocessUrl`) runs inline within the HTTP request (< 5 ms typical) so users get immediate feedback once Stage A rules are integrated.
2. The lifecycle state machine explicitly models `awaiting_engine`, `queued`, `processing`, `completed`, `failed`, `cancelled`, and `expired`, and `GET /api/v1/analysis/[id]/status` + `GET /api/v1/results/[id]` are already exposed for asynchronous polling when heavy ML inference or multi-step threat-intel lookups are added later.

## Rationale
- Avoids unnecessary queue infrastructure latency for sub-second rule-based checks on Vercel Serverless Functions.
- Preserves clean forward compatibility for background workers without changing public API routes.
