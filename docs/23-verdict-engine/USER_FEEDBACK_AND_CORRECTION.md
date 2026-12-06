# User Feedback and Correction

## Endpoint (`POST /api/v1/feedback`)
- Accepts `{ analysisId, decisionOutcome: "changed" | "confirmed" | "unsure", helpful, category?, note? }`.
- Redacts any accidental PIN/OTP/NID tokens in `note` via `redactSensitiveTokens` before calling `saveUserFeedback` into `user_feedback`.
- Returns `503 SERVICE_UNAVAILABLE` when `DATABASE_URL` is unconfigured (`400` on invalid payload).
- Feedback is stored strictly separate from verified ground truth and never auto-modifies detection rules or classification thresholds.
