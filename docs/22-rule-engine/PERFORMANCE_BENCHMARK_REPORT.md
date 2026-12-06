# Performance Benchmark Report

## Measured Latency (`tests/unit/rule-engine.test.ts` & `orchestrator.test.ts`)
- **Per-Sample Rule Execution (`runRuleEngine`):** `< 1 ms` typical, bounded `< 50 ms` worst-case assertion across all 29 synthetic samples.
- **Full End-to-End Orchestration (`preprocess` + `runRuleEngine`):** `0.27 ms – 2.72 ms` observed in Node unit runs.
- **Dependency Footprint:** Zero heavy NLP/ML runtime dependencies added; pure TypeScript + `node:crypto`.
