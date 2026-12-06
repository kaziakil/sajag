# Analysis Request Lifecycle

## State Machine (`src/server/analysis/lifecycle.ts`)
`AnalysisLifecycleState` defines 10 canonical states:
`received`, `validating`, `preprocessing`, `awaiting_engine`, `queued`, `processing`, `completed`, `failed`, `cancelled`, `expired`.

## Allowed Transitions (`ALLOWED_TRANSITIONS`)
- `received` -> `["validating", "failed", "cancelled"]`
- `validating` -> `["preprocessing", "failed", "cancelled"]`
- `preprocessing` -> `["awaiting_engine", "queued", "processing", "failed", "cancelled"]`
- `awaiting_engine` -> `["queued", "processing", "completed", "failed", "expired"]`
- `queued` -> `["processing", "failed", "cancelled", "expired"]`
- `processing` -> `["completed", "failed", "cancelled"]`
- Terminal states (`completed`, `failed`, `cancelled`, `expired`) -> `[]` (no further transitions).

## Enforcement
`assertValidTransition(from, to)` throws an error if `canTransition(from, to)` is false, preventing skipped or backward state mutations.
