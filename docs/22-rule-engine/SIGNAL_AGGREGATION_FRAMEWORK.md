# Signal Aggregation Framework

## Implementation (`src/server/detection/aggregator.ts`, `agg-1.0.0`)
`aggregateSignals` combines per-rule `AggregationInputItem` outputs into `AggregatedDetectionOutput`:
1. **Deduplication:** Deduplicates by `dedupKey` and `signalId` so repeated variants of the same signal cannot inflate counts.
2. **Contradiction Tracking:** Records `SignalContradiction` entries if triggered rules declare mutually offsetting `contradictsSignalIds`.
3. **Traceability:** Preserves `triggeredRules`, `signals` (from `RISK_SIGNAL_LIBRARY`), `evidence`, `failedRuleIds`, `engineVersion`, and `aggregatorVersion`.
4. **No Premature Scoring:** Does not compute weighted sums or emit a final 4-tier verdict.
