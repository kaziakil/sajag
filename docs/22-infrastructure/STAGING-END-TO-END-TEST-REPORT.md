# SAJAG — Staging End-to-End Test Report

- **Live Deployed Staging E2E:** **Blocked** (no deployed staging URL or live Neon/Upstash/Better Auth).
- **Local Pre-Staging E2E & Integration Evidence:**
  - Playwright E2E (`chromium` & `mobile-chrome`): `18/18` passed (`smoke.spec.ts` + `directive-008-journeys.spec.ts`, `0` `axe-core` WCAG 2.2 AA violations).
  - Vitest (`vitest run`): `43/43` files, `153/153` tests passed.
  - Android Vitest: `1/1` file, `5/5` tests passed.
- **Next Step:** After Vercel staging deployment, run `pnpm staging:verify --url <STAGING_URL>` and `PLAYWRIGHT_BASE_URL=<STAGING_URL> pnpm test:e2e -- --reporter=list`.
