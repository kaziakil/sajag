# User Dashboard Architecture (ST05-PH17-WP01)

## 1. Architectural Overview
SAJAG's authenticated user dashboard (`src/app/dashboard/*`) provides an optional personal experience on top of the public-first core platform. Anonymous users continue to check messages, check URLs, submit reports, browse threat intelligence, and read awareness guides without registration.

## 2. Layer Separation
- **Authentication & Session Layer:** Reuses Better Auth (`getAuth`, `isAuthConfigured`) via `src/server/dashboard/service.ts` (`getDashboardSession`) and `src/server/dashboard/page-guard.ts` (`requireDashboardPageSession`).
- **Domain Service Layer (`src/server/dashboard/service.ts` & `types.ts`):** Enforces strict server-side `ownerUserId` ownership checks on every read, mutation, export, and deletion request. Throws `AppError(403, "AUTHORISATION_ERROR")` on cross-user access attempts.
- **API Route Layer (`src/app/api/v1/dashboard/*`):** All 6 route handlers (`overview`, `saved`, `notifications`, `settings`, `data/export`, `data/delete`) validate session authentication (`401 UNAUTHENTICATED` when absent) and return `Cache-Control: no-store`.
- **UI Layer (`src/components/dashboard/DashboardShell.tsx` + `src/app/dashboard/*`):** Server Components enforce `requireDashboardPageSession(nextPath)` and pass initial data to client interactive views.

## 3. Security & Privacy Boundaries
- Zero auto-claiming of anonymous checks upon login.
- Zero exposure of internal moderator/reviewer notes (`internalReviewNotes`) in user-facing report history.
- Separate opt-in consent toggles (`allowResearchTelemetry`, `allowModelImprovement`) never bundled with core service usage.
