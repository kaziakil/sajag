# End-to-End Test Report

## 1. Playwright E2E Suite (`tests/e2e/smoke.spec.ts`)
Verified journeys executed against `next dev --turbopack`:
- Homepage, navigation, language switch (`bn` <-> `en`), and `/api/v1/health`.
- Mobile `360x800` navigation drawer & zero horizontal overflow.
- Public routes (`/report`, `/learn`, `/about`, `/privacy`) passing `axe-core`.
- Unknown route rendering accessible `404` page.
- Unauthenticated `/admin` and `/dashboard` redirecting to `/admin/login`.
- **Journey A & B:** `/check/message` & `/check/url` accessible forms + live `POST /api/v1/analyze/message` and `POST /api/v1/analyze/url` API roundtrips.
