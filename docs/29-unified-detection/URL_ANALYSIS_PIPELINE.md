# URL Analysis Pipeline

## Flow (`orchestrateAnalysis({ inputType: "url", ... })`)
Rate limit -> `preprocessUrl` (canonicalisation, SSRF guard, zero `fetch()`) -> `runUnifiedDetectionFusion` (`runRuleEngine` + `ThreatIntelligenceService.lookupUrl`) -> `assessVerdict` -> metadata persistence -> `200 OK VerdictAssessment`.
