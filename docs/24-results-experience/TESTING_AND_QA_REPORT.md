# Testing and QA Report

## Verified Suites
- **Unit & Component Tests (`tests/unit/results-experience.test.tsx`):** Verified all 4 verdict states in both Bangla and English, non-guarantee disclaimer on `no_red_flags_found`, privacy analytics payload, and `ResultPageClient` unavailable state (`15/15` files, `61/61` tests passing).
- **Playwright E2E + `axe-core` (`tests/e2e/smoke.spec.ts`):** Verified `/check/message`, `/check/url`, and `/results/550e8400-e29b-41d4-a716-446655440000` across Chromium and Mobile Chrome (`0` a11y violations).
