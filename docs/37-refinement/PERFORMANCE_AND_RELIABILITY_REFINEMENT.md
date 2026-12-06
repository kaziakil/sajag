# Performance and Reliability Refinement

- **Vercel Serverless Config:** `sin1` (Singapore) region + `maxDuration: 15` (`vercel.json`), `Cache-Control: no-store` on private/API routes.
- **Concurrency & Latency:** `50` concurrent `orchestrateAnalysis` executions completed in `< 5,000ms` total; all Phase A and Holdout checks completed cleanly.
- **Reliability:** Fail-safe ML fallback, safe `503` readiness/storage handling when `DATABASE_URL` is absent, and `public:`-only Android offline cache.
