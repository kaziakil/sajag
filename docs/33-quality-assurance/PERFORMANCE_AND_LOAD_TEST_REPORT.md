# Performance and Load Test Report

## 1. In-Process Concurrency Baseline (`tests/unit/system-qa-integration.test.ts`)
- **Test:** 50 concurrent `orchestrateAnalysis` message-analysis executions across 5 simulated client identifiers in Node.js Vitest.
- **Observed Result:** All 50 completed cleanly in `< 5,000 ms` total wall-clock time; individual evaluation samples completed well under `2,000 ms`.
- **ML Baseline Inference (`ml/reports/evaluation_results.json`):** `0.0052 ms` average inference time for TF-IDF Linear SVM & Logistic Regression.

## 2. Limitation
Production-scale HTTP load testing against live Neon PostgreSQL and Upstash Redis is deferred until `DEC-012` staging infrastructure is provisioned.
