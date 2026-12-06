# Evidence Assessment and Aggregation

## How Aggregated Evidence Feeds Verdicts
- `AggregatedDetectionOutput` provides deduplicated `triggeredRules` and bilingual `evidence` (`agg-1.0.0`).
- Purely `informational` signals (such as `URL-HTTP-001` plain `http://`) are excluded from `actionableSignals` so they inform the user without falsely classifying an ordinary HTTP site as `suspicious`.
- Every `VerdictAssessment.reasons` entry links back to `signalId`, `ruleId`, `category`, `severity`, and `reliability`.
