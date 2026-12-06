# Rule Engine Architecture — SAJAG

## Overview
SAJAG's rule-based scam detection engine (`src/server/detection/`, version `rules-1.0.0`) is the platform's first interpretable detection layer. It evaluates preprocessed messages (`PreprocessedMessage`) and URLs (`PreprocessedUrl`) without fabricating a final user-facing verdict.

## Modular Flow
```text
Analysis Request -> orchestrateAnalysis -> preprocessMessage / preprocessUrl
  -> runRuleEngine (registry.getActiveRules)
  -> Per-Rule Evaluation (rules-message.ts / rules-url.ts)
  -> Evidence Generation (bilingual Bangla-first + English)
  -> Signal Aggregation (aggregator.ts, agg-1.0.0)
  -> Structured AggregatedDetectionOutput -> Future Verdict Engine
```

## Key Architectural Properties
- **Decoupled Definitions**: Rule metadata and `evaluate(ctx)` predicates live in `rules-message.ts` and `rules-url.ts`, separate from execution (`engine.ts`) and aggregation (`aggregator.ts`).
- **Per-Rule Failure Isolation**: `runRuleEngine` wraps each rule evaluation in `try/catch`, recording `failedRuleIds` without aborting the remaining rules.
- **Zero-Verdict Integrity**: Outputs structured `signals` and `evidence` while leaving `engineStatus: "pending_integration"` at the orchestrator boundary until the Verdict Engine is implemented.
