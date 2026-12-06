# Testing and QA Report

## Verified Suites
- Python pipeline: `validate_dataset.py` (`36` samples, `0` leakage) & `train_and_evaluate.py` (`3` baseline models evaluated).
- Vitest (`tests/unit/ml-pipeline.test.ts`): Model registry promotion guard (`403`), schema validation, fail-safe `disabled` inference, `401` on `/api/internal/ml/classify`, and orchestrator integration (`19/19` files, `78/78` tests total).
