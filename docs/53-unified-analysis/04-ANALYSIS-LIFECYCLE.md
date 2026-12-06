# 04 — Analysis Lifecycle

**Work Package:** `ST06-PH19-WP01`  
**Implementation:** `src/server/analysis/lifecycle.ts`

Enforces explicit forward transitions (`received` -> `validating` -> `preprocessing` -> `awaiting_engine` -> `processing` -> `completed`, plus failure states) via `canTransition()` and `assertValidTransition()`, rejecting invalid or backward jumps (verified in `tests/unit/analysis-orchestrator.test.ts`). Synchronous execution is used because deterministic preprocessing + rule/fusion evaluation runs in milliseconds well within Vercel's 15s `maxDuration`.
