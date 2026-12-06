# Reporting and User Account QA

## 1. Verified Workflows
- `tests/unit/reporting.test.ts`: Anonymous and reference-linked scam report submission, moderation consent enforcement, and PII redaction.
- `tests/unit/user-dashboard.test.ts` (4/4 passing):
  - Cross-user IDOR attempts throw `403 AUTHORISATION_ERROR` (check history, report history, notifications, saved resources).
  - Draft awareness articles cannot be saved (`404 NOT_FOUND`); duplicate saves prevented.
  - Data export and account deletion transition `accountStatus` to `"deletion_pending"` and clear personal dashboard records.
  - All 6 `/api/v1/dashboard/*` endpoints return `401` when unauthenticated.
