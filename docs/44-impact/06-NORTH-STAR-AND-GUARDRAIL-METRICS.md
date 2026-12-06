# 06 — North-Star and Guardrail Metrics

## North-Star Metric (`src/server/impact/metrics.ts`)
**Checks where the user changed or confirmed a decision (`decisionOutcome: "changed" | "confirmed"`), measured through an explicit in-app response.**
- Strictly separated from `result_viewed` (passive views never count as decision impact).
- Stated intention or feedback does not by itself prove monetary loss was prevented.

## Guardrail Metrics
- False-positive rate on legitimate bank/MFS/gov messages (`target: 0` on benchmark controls).
- False-negative rate on critical OTP/PIN scams.
- Misleading reassurance (`No red flags found` misinterpreted as "Safe").
- `Can't tell` rate (`cantTellSurgeAlert` > `25%`), privacy complaints, accessibility failures, and incorrect public alerts.
