# SAJAG (সজাগ) — Model Evaluation & Validation Framework

**Date:** 2026-12-06

---

- **Metrics:** Precision, Recall, F1, Specificity, False-Positive Rate (FPR on legitimate BD financial SMS), FNR, PR-AUC, Confusion Matrix, and Calibration (ECE / Brier score).
- **Mandatory Disaggregation:** Report every metric separately by **language** (`bn`, `banglish`, `en`, `code_mixed`) and **scam category** (MFS, OTP, job, investment, URL, benign).
- **Leakage Prevention:** Campaign-aware deduplication and temporal holdout before splitting; `frozen_test` is never tuned on.
- **Model Card Requirement:** Every candidate model requires a documented Model Card recording dataset version, disaggregated metrics, known weaknesses, and false-positive audit before promotion.
