# Evaluation and Calibration Report

## Evaluation Metrics (`tests/unit/verdict-engine.test.ts`)
- **False Reassurance Rate (Suspicious -> `no_red_flags_found`):** **`0 / 18` (`0.00`)** across all suspicious synthetic message and URL samples.
- **Negative Control Specificity (`no_red_flags_found` on legitimate/educational samples):** **`11 / 11` (`100%`)**.
- **Failure & Contradiction Handling:** `failed`, `incomplete`, `hasSufficientContext: false`, and `contradictions.length > 0` all resolved deterministically to `cant_tell`.
- **Calibration Status:** Qualitative confidence labels only (`QualitativeConfidence`). Statistical calibration (Platt scaling, isotonic regression, ECE, Brier score) is deferred until a large labelled real-world dataset is collected.
