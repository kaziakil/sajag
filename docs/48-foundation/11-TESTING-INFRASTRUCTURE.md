# 11 — Testing Infrastructure

**Work Package:** `ST06-PH14-WP01`

---

## 1. Testing Stack

| Layer | Tooling | Configuration | Verified Baseline |
|---|---|---|---|
| **Unit & Integration** | Vitest `^4.1.0` + `jsdom` | [vitest.config.ts](../../vitest.config.ts) | `31/31` files, `111/111` tests passing |
| **Component & A11y** | `@testing-library/react`, `@testing-library/jest-dom`, `axe-core` | [tests/setup.ts](../../tests/setup.ts) | Integrated in component specs |
| **Android Companion** | Vitest `^4.1.0` | [android-app/vitest.config.ts](../../android-app/vitest.config.ts) | `1/1` file, `5/5` tests passing |
| **End-to-End** | Playwright `^1.65.2` | [playwright.config.ts](../../playwright.config.ts) | `12/12` E2E tests verified in baseline |

---

## 2. Scope Honesty

Passing the automated test suite verifies code logic, validation, error handling, health endpoints, and UI rendering in local/mocked environments. It does **not** claim live Neon DB, Upstash Redis, or physical Android `.apk` verification until `DEC-012` staging is provisioned.
