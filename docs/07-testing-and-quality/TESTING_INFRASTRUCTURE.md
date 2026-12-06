# SAJAG (সজাগ) — Testing Infrastructure

Documents the automated testing setup, conventions, and verification commands.

---

## 1. Configured Tools

| Layer | Tool | Configuration |
| :--- | :--- | :--- |
| **Unit & Component** | Vitest + React Testing Library + `@testing-library/jest-dom` | `vitest.config.ts`, `tests/setup.ts` |
| **End-to-End** | Playwright (`Desktop Chrome` + `Pixel 5` mobile) | `playwright.config.ts` |
| **Accessibility** | `axe-core` (plus RTL semantic queries) | Ready for Playwright/component integration |

---

## 2. Directory & Naming Conventions

- `tests/unit/**/*.test.{ts,tsx}` — Pure unit tests and isolated component tests (use `// @vitest-environment node` for server-only modules such as `src/config/env.ts`).
- `tests/integration/**/*.test.{ts,tsx}` — Service/API/DB integration tests.
- `tests/e2e/**/*.spec.ts` — Playwright end-to-end and accessibility smoke tests.

---

## 3. Running Tests

- `pnpm test` — Run all Vitest unit/integration tests.
- `pnpm test:e2e` — Run Playwright E2E tests (requires Playwright browsers installed: `pnpm exec playwright install chromium`).
