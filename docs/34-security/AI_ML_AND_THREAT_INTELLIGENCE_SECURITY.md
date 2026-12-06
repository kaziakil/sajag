# AI/ML and Threat Intelligence Security

## 1. ML Pipeline (`ml/` & `src/server/ml/`)
- Only approved models in the model registry may participate in `orchestrateAnalysis`.
- Fail-safe design ensures ML inference timeouts or disabled ML never crash the pipeline or produce false clean verdicts.
- Datasets (`ml/data/`) enforce split isolation (`0` train/test leakage) and synthetic/redacted provenance.

## 2. Threat Intelligence (`src/server/intelligence/`)
- Report submissions create unverified candidates only; public listing requires explicit verification + separate-duty publication approval.
- Expired and revoked indicators are excluded from active matching and public alerts.
