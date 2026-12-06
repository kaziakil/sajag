# SAJAG (সজাগ) — AI Model Evaluation Framework

**Date:** 2026-12-06

---

## 1. Why Overall Accuracy Is Insufficient

In real-world messaging, legitimate messages vastly outnumber scams (or vice versa in user-submitted queues). A classifier predicting the majority class can score high accuracy while failing dangerously on scams or benign MFS alerts.

## 2. Mandatory Evaluation Metrics

- **Per-Class & Aggregate:** Precision, Recall, F1-score, Specificity, False-Positive Rate (FPR on benign BD MFS/bank SMS), False-Negative Rate (FNR), Confusion Matrix, and PR-AUC.
- **Calibration:** Expected Calibration Error (ECE) / reliability diagrams before any score influences thresholds.
- **Disaggregated Reporting (Mandatory):** Report metrics separately by:
  - **Language:** Standard Bangla, Informal Bangla, Banglish, Code-Mixed, English.
  - **Category:** MFS impersonation, OTP theft, job/task, phishing URL, legitimate.
  - **Dataset Split:** Campaign-aware `frozen_test` (never tuned on), temporal holdout, and `adversarial_test`.

## 3. Release Gates for Any ML Model

1. Must beat the deterministic rule baseline on the campaign-split `frozen_test` set.
2. Must not exceed acceptable FPR on the legitimate BD financial SMS challenge set.
3. Must report per-language metrics transparently (strong English cannot mask weak Banglish).
