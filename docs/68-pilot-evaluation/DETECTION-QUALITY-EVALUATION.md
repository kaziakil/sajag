# Detection Quality Evaluation — SAJAG (`rules-1.0.0` / `fusion-1.0.0`)

## 1. Reproducible Baseline Executed (2026-12-07)
- **Command:** `pnpm exec vitest run tests/unit/preprocessing.test.ts tests/unit/rule-engine.test.ts tests/unit/ml-pipeline.test.ts tests/unit/unified-fusion.test.ts tests/unit/verdict-engine.test.ts tests/unit/pilot-benchmark.test.ts tests/unit/release-candidate-benchmark.test.ts`
- **Result:** **`7/7` files, `31/31` tests passed** (`rules-1.0.0`, `fusion-1.0.0`).

## 2. Pipeline Component Assessment
| Component | Status | Limitations |
| :--- | :--- | :--- |
| Text Preprocessing (`src/server/preprocessing/`) | Verified on synthetic corpus | Real-world Banglish/dialect drift unmeasured |
| Rule Engine (`src/server/detection/`) | Verified (`7/7` tests) | Coverage bounded to authored synthetic patterns |
| ML Pipeline (`tests/unit/ml-pipeline.test.ts`) | Fail-safe verified when ML disabled | No live production-trained Bangladesh corpus model deployed yet |
| Threat Intel & Evidence Fusion (`src/server/fusion/`) | Verified (`5/5` tests) | Live external reputation feeds pending `DEC-012`/governance |
| Verdict Orchestrator (`src/server/verdict/`) | Verified (`7/7` tests) | Real-world calibration requires Stage B ground-truth labels |

> [!NOTE]
> Live field Precision, Recall, Macro F1, FPR, and FNR are **Not Evaluable** until Stage B collects consented, expert-annotated inputs.
