# API Contract and Developer Experience — SAJAG

- **Response Contract:** Preserves the 4 approved verdicts (`likely_scam`, `suspicious`, `no_red_flags`, `cant_tell`), evidence summaries, explicit limitations, recommended actions, `ruleEngineVersion`, `fusionPolicyVersion`, and ISO-8601 timestamps.
- **Error Envelope:** Uniform `apiError(code, message, status)` with `Cache-Control: no-store` and zero stack-trace leakage.
- **Developer Experience Requirements:** OpenAPI/JSON schema reference, error-code catalog (`VALIDATION_ERROR`, `AUTHENTICATION_ERROR`, `AUTHORISATION_ERROR`, `RATE_LIMITED`, `SERVICE_UNAVAILABLE`), idempotency guide, and synthetic sandbox examples.
