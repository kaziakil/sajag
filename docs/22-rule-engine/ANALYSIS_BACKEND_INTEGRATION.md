# Analysis Backend Integration

## Orchestrator Integration (`src/server/analysis/orchestrator.ts`)
`orchestrateAnalysis` now invokes `runRuleEngine` immediately after `preprocessMessage` or `preprocessUrl` and returns `detection: AggregatedDetectionOutput` alongside `analysisId`, `correlationId`, `lifecycleState: "awaiting_engine"`, and `engineStatus: "pending_integration"`.

## API Route Behaviour
- `POST /api/v1/analyze/message` and `POST /api/v1/analyze/url` return `501 DETECTION_ENGINE_PENDING` with `ruleEngineVersion` and `triggeredRuleCount` in `details`, preserving the honest boundary until the Verdict Engine is built.
- Structured logs emit only `ruleEngineVersion` and `triggeredRuleCount` (zero raw input or raw evidence text).
