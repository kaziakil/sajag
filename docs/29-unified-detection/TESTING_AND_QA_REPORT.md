# Testing and QA Report

## Verified Suites (`tests/unit/unified-fusion.test.ts` + Full Regression)
- Rules + Verified Intel URL fusion (with zero `fetch()`).
- Exclusion of expired and revoked indicators during fusion.
- ML-vs-Rules contradiction handling -> `cant_tell`.
- Rule-engine failure degradation -> `analysisStatus = "failed"` -> `cant_tell`.
- Full test suite: **20/20 Vitest files, 83/83 tests passed** + **10/10 Playwright E2E + `axe-core` tests passed**.
