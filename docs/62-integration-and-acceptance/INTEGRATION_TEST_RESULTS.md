# Integration Test Results (Prompt 71 / Sprint 15)

| Check / Suite | Command | Observed Result |
|---|---|---|
| **Prettier Format Check** | `pnpm format:check` | **Passed** (`All matched files use Prettier code style!`) |
| **TypeScript Check** | `pnpm typecheck` | **Passed** (`0` errors) |
| **ESLint** | `pnpm lint` | **Passed** (`0` errors, `0` warnings) |
| **Web Unit & Integration Suite** | `pnpm test` | **Passed** (`35/35` files, `120/120` tests) |
| **Android Companion Suite** | `pnpm exec vitest run --config android-app/vitest.config.ts` | **Passed** (`1/1` file, `5/5` tests) |
| **Playwright E2E + WCAG 2.2 AA (`axe-core`)** | `pnpm exec playwright test --reporter=list --workers=1` | **Passed** (`12/12` tests in `36.2s`; note: 4-worker parallel cold dev-server run timed out 2 tests due to cold Turbopack compilation contention, both passed cleanly under `--workers=1`) |
| **Production Build** | `pnpm build` | **Passed** (Next.js `16.5.0` Turbopack, `21/21` static pages) |
