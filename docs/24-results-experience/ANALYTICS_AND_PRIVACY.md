# Analytics and Privacy

## Implementation (`src/lib/analytics/events.ts`)
`trackResultEvent` dispatches typed `sajag:analytics` events (`result_viewed`, `evidence_expanded`, `feedback_submitted`, `report_initiated`, `recheck_initiated`) containing only `inputType`, `verdict`, `helpful`, and `decisionOutcome` — strictly excluding raw messages, URLs, and PII.
