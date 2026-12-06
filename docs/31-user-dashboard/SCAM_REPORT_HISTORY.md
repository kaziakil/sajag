# Scam Report History

## 1. User-Visible Fields
`/dashboard/reports` and `/dashboard/reports/[id]` display:
- Report ID, category, target type, and submission timestamp
- Current moderation lifecycle status (`submitted`, `under_review`, `resolved`, `dismissed`)
- Status explanation summary for the reporter

## 2. Internal Note Isolation
Internal moderator/reviewer notes (`internalReviewNotes`), analyst identifiers, and internal escalation flags are strictly excluded from `UserReportItem` and never serialised to `/api/v1/dashboard/*` or `/dashboard/reports/*`.
