# ML Handover — Prompt 37 (`ST05-PH14-WP01`)

## Summary of Delivered Artifacts
- `ml/` (`data/synthetic_scam_corpus.jsonl`, `scripts/validate_dataset.py`, `scripts/train_and_evaluate.py`, `reports/eda_summary.json`, `reports/evaluation_results.json`)
- `src/server/ml/` (`types.ts`, `registry.ts`, `service.ts`) & `POST /api/internal/ml/classify`
- Integrated fail-safe hook in `src/server/analysis/orchestrator.ts`
- `tests/unit/ml-pipeline.test.ts` (`78/78` Vitest total) & 24 docs in `docs/28-ml/`
