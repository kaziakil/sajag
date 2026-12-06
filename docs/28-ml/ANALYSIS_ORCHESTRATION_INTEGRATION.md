# Analysis Orchestration Integration

## `orchestrateAnalysis` (`src/server/analysis/orchestrator.ts`)
Invokes `classifyWithMlService` on `pre.redactedText` and `pre.language` after rule execution, recording `mlStatus` (`"disabled"` when no production model is active) without altering rule evidence or verdict integrity.
