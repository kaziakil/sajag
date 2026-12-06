# Report Lifecycle and Status Policy

## State Machine (`src/server/reporting/lifecycle.ts`)
Matches `reportStatusEnum`: `user_reported` -> `under_review` -> `corroborated` / `verified` / `rejected` -> `closed`. Enforced via `canTransitionReport` and `assertReportTransition` (409 on invalid transitions).
