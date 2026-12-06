# Conflict and Uncertainty Handling

## Conflict Rules
When ML predicts `scam` without corroborating rule evidence, `runUnifiedDetectionFusion` appends a `SignalContradiction` so `assessVerdict` resolves conservatively to `cant_tell` instead of overclaiming `likely_scam`.
