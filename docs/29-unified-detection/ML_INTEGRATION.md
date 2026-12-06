# ML Integration

## Fail-Safe Adapter (`classifyWithMlService`)
Receives `pre.redactedText` and `pre.language`. Currently returns `status: "disabled"` (`DEC-054`) while no production ML model is approved. When enabled, contradictory ML-only `scam` predictions without corroborating rules record an explicit contradiction rather than forcing `likely_scam`.
