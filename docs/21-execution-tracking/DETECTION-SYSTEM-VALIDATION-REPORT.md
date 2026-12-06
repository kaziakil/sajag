# Detection System Validation Report — Directive 001

- **Versions Inspected:** `rules-1.0.0`, `fusion-1.0.0` (`src/server/{preprocessing,detection,url-processing,fusion,verdict}/`).
- **Automated Verification (`pnpm test`):** All detection, preprocessing, rule-engine, ML fail-safe, unified fusion, verdict-engine, pilot-benchmark, and release-candidate-benchmark suites pass (`31/31` tests across 7 core files).
- **Safe Fallback Verified:** When ML is disabled (`ml-pipeline.test.ts`), `orchestrateAnalysis()` preserves rule/intel evidence without fabricating ML confidence or reassuring verdicts.
- **Limitations Documented:** Real-world Bangladeshi field Precision, Recall, FPR, and FNR remain **unmeasured** until Owner-approved Stage B Closed Alpha collects consented field samples (`ISSUE-005`).
