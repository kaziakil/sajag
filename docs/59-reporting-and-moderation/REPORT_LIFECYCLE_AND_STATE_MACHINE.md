# Report Lifecycle and State Machine

Defined in `src/server/reporting/lifecycle.ts`:
`user_reported` -> `under_review` -> `corroborated` -> `verified` -> `closed` (plus `rejected` -> `closed` / `under_review`). Invalid or backward transitions (e.g., `closed` -> `verified`) throw `AppError("VALIDATION_ERROR", ..., 409)` via `assertReportTransition()`.
