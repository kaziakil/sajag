# Pilot Usage Metrics — SAJAG

## 1. Live Field Data Status
- **Observed Live Pilot Usage:** **None (0 external participants, 0 live checks)** — live pilot not activated (`Gate C/D/E` blocked). No usage statistics are fabricated.

## 2. Instrumented Metric Structure (`src/lib/analytics/events.ts`)
- Distinguishes registered accounts vs. activated participants vs. users completing `>= 1` check vs. returning sessions (never counting page views as completed checks).
- Tracks `result_viewed`, `evidence_expanded`, `feedback_submitted`, `report_initiated`, and `recheck_initiated` without raw message text, raw URLs, or personal identifiers.
- Tracks device/network compatibility across Android mobile viewports (`360px+`) and low-bandwidth conditions once `DEC-012` staging/pilot is live.
