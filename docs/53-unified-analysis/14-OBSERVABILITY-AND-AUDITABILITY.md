# 14 — Observability and Auditability

**Work Package:** `ST06-PH19-WP01`  
**Implementation:** `src/server/logging/logger.ts` (`logEvent`)

`orchestrateAnalysis()` emits structured JSON logs containing `correlationId`, `inputType`, `language`, `charLength`, `redactedCount`, `ruleEngineVersion`, `fusionPolicyVersion`, and `triggeredRuleCount` — never raw message text, raw URLs, OTPs, PINs, or tokens.
