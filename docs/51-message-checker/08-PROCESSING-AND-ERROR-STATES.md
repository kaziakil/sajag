# 08 — Processing and Error States

**Work Package:** `ST06-PH17-WP01`

- `MessageCheckerForm` manages `submitting`, `validationError`, `networkError`, `enginePendingNotice`, and `assessment` states.
- Failed requests, rate limits (`429`), or service-unavailable (`503`) responses display safe user-facing alerts and never convert errors into `"No red flags found"`.
