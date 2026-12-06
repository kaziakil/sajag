# Independent Regression and Benchmark Report

- **Independent Holdout Benchmark (`tests/unit/release-candidate-benchmark.test.ts`):** `10` independent holdout scenarios (`5` scam/suspicious, `5` legitimate across Bangla, Banglish, English, Mixed, and URLs) passed with `0` false positives (`tn = 5`, `fp = 0`) and `tp >= 4`.
- **Full Regression:** `27/27` web Vitest files (`103/103` tests), `1/1` Android Vitest file (`5/5` tests), `pnpm typecheck`, `pnpm lint`, `pnpm build`, and `12/12` Playwright E2E + `axe-core` tests.
