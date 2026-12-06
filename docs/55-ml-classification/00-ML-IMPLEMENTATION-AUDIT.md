# 00 — ML Implementation Audit (Prompt 64 / Sprint 8)

**Work Package:** `ST06-PH21-WP01` (Prompt 64 — ML Classification Pipeline, Multilingual Scam Classification, Dataset Governance, Model Evaluation & Safe Detection Integration)  
**Audit Date:** 2026-12-07  
**Baseline Commit:** `3bc4cc5`

---

## 1. Existing Implementation Inventory

| Component | Existing File | Status |
|---|---|---|
| **Dataset & Reports (`ml/`)** | `ml/data/synthetic_scam_corpus.jsonl`, `ml/reports/eda_summary.json`, `ml/reports/evaluation_results.json` | **Already Implemented (Synthetic)** |
| **Python Scripts** | `ml/scripts/validate_dataset.py`, `ml/scripts/train_and_evaluate.py` | **Already Implemented** |
| **ML Registry & Governance** | `src/server/ml/registry.ts` (`listRegisteredModels`, `getActiveProductionModel`, `promoteMlModel`) | **Already Implemented** |
| **ML Service & Schemas** | `src/server/ml/service.ts` (`classifyWithMlService`), `src/server/ml/types.ts` | **Already Implemented** |
| **Internal Inference Route** | `src/app/api/internal/ml/classify/route.ts` (`POST /api/internal/ml/classify`) | **Already Implemented** |
| **Unified Fusion Integration** | `src/server/fusion/engine.ts` (`runUnifiedDetectionFusion`) | **Already Implemented** |
| **Automated Tests** | `tests/unit/ml-pipeline.test.ts` | **Already Implemented** |

---

## 2. Critical Honesty & Governance Findings

- **No Production Model Active:** `getActiveProductionModel()` intentionally returns `null`; unapproved models are blocked from promotion (`Cannot promote unapproved model`).
- **Synthetic Corpus Only:** Current evaluation metrics in `ml/reports/evaluation_results.json` come from `synthetic_scam_corpus.jsonl` and must **not** be presented as real-world production accuracy.
- **No Unconsented Training:** Private user checking submissions are never used for model training without explicit separate consent.
