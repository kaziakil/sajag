# Integration Test Plan

Covers:
1. Web Vitest unit & cross-module integration suites (`tests/unit/*.test.{ts,tsx}`, including `system-qa-integration.test.ts`).
2. Android companion unit & API client suite (`android-app/tests/android-app.test.ts`).
3. Playwright browser E2E & WCAG 2.2 AA `axe-core` suite (`tests/e2e/smoke.spec.ts`) across desktop and `360x800` mobile viewports.
4. Static verification (`pnpm format:check`, `pnpm typecheck`, `pnpm lint`, `pnpm build`).
