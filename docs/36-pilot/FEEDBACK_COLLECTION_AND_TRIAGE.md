# Feedback Collection and Triage

## 1. In-App Feedback (`POST /api/v1/feedback`)
- Captures `decisionOutcome` (`changed`, `confirmed`, `unsure`), `helpful` (`boolean`), optional `category`, and bounded `note` (max 300 chars).
- Validated in `tests/unit/pilot-benchmark.test.ts` (returns `503 SERVICE_UNAVAILABLE` cleanly when `DATABASE_URL` is unconfigured).

## 2. Triage Policy
Feedback is triaged into: incorrect verdict, missing indicator, unclear explanation, language issue, technical error, privacy concern, or accessibility issue. Feedback never automatically promotes indicators into public threat intelligence.
