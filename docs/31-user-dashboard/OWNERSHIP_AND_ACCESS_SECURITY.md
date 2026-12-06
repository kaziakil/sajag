# Ownership and Access Security

## 1. Server-Side IDOR Prevention
Every single-record lookup (`getUserHistoryById`, `getUserReportById`, `markUserNotificationRead`, `removeSavedResource`) checks `record.ownerUserId === session.userId`. Cross-user access throws `AppError(403, "AUTHORISATION_ERROR")`.

## 2. Route & API Protection
- **Page Guard:** `requireDashboardPageSession(nextPath)` in `src/server/dashboard/page-guard.ts` redirects unauthenticated requests to `/admin/login?next=<encoded>`.
- **API Guard:** All 6 `/api/v1/dashboard/*` route handlers return `401 UNAUTHENTICATED` when `getDashboardSession()` returns `null`.
- **Unit Test Coverage:** `tests/unit/user-dashboard.test.ts` explicitly verifies cross-user IDOR blocking and `401` responses across all 6 dashboard endpoints.
