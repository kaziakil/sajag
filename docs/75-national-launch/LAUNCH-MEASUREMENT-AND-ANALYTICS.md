# Launch Measurement and Analytics — SAJAG

- **North-Star Metric (`src/lib/analytics/events.ts`):** **Checks where the user changed or confirmed a decision, measured via explicit `feedback_submitted.decisionOutcome`.**
- **Adoption & Product Metrics:** Checker starts, completed checks (message vs. URL), completion rate, failure rate, p95 latency, report submissions, and returning users (never equating check volume with prevented financial loss).
- **Trust & Safety Guardrails:** Legitimate bank/MFS false positives, false negatives, `cant_tell` share, correction requests, and privacy complaints (`0` critical target).
- **Privacy Guarantee:** Zero raw messages, zero raw URLs, zero OTPs/NIDs in analytics.
