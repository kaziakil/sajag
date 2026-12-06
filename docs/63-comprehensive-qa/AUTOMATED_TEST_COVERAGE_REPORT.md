# Automated Test Coverage Report

- **Web Unit & Integration (`pnpm test`):** `35/35` files, `120/120` tests passing.
- **Android Companion (`android-app` Vitest):** `1/1` file, `5/5` tests passing.
- **Playwright E2E + `axe-core` (`--workers=1`):** `12/12` tests passing (`36.2s`).
- **Static & Build Gates:** `pnpm format:check`, `pnpm typecheck`, `pnpm lint`, `pnpm build` all passing.
- **CI Workflow (`.github/workflows/ci.yml`):** Enforces format, typecheck, lint, web tests, Android tests, `pnpm audit --audit-level=high --prod`, and production build.
