# Feedback and Reporting Integration

## Feedback (`ResultFeedbackSection.tsx` -> `POST /api/v1/feedback`)
- Collects optional `helpful` + `decisionOutcome` (`confirmed`, `changed`, `unsure`) + redacted note without altering verdicts automatically.
## Reporting
- `ResultDashboard` links directly to `/report?ref=<assessmentId>` without auto-publishing unverified reports.
