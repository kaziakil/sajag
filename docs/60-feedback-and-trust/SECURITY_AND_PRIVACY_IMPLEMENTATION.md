# Security and Privacy Implementation

- `redactSensitiveTokens()` sanitises feedback notes before persistence (`src/app/api/v1/feedback/route.ts`).
- `getDashboardSession()` returns `401` for unauthenticated requests on all `/api/v1/dashboard/*` endpoints.
- Cross-user IDOR protection verified in `tests/unit/user-dashboard.test.ts` across history, reports, saved items, and notifications.
