# Model Monitoring and Drift

## Readiness
`mlStatus` and `ruleEngineVersion` are tracked per request without storing raw user messages. Automated retraining is prohibited; model promotion requires explicit admin review (`promoteMlModel`).
