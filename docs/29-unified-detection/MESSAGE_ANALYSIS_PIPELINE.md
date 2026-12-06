# Message Analysis Pipeline

## Flow (`orchestrateAnalysis({ inputType: "message", ... })`)
Rate limit -> `preprocessMessage` (NFC, language ID, PII redaction) -> `runUnifiedDetectionFusion` (`runRuleEngine` + fail-safe `classifyWithMlService`) -> `assessVerdict` -> metadata persistence -> `200 OK VerdictAssessment`.
