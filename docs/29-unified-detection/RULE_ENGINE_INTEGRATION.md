# Rule Engine Integration

## Integration (`runUnifiedDetectionFusion`)
Executes `runRuleEngine(ctx)` inside an isolated `try/catch`. Preserves rule IDs, rule versions, and bilingual explanations, setting `componentStatus.rules = "failed"` on failure so downstream verdicts degrade to `cant_tell`.
