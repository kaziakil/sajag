# Detection Evaluation Report

## Evaluation Results (`tests/unit/rule-engine.test.ts`)
Evaluated across all **29** synthetic samples (`21` messages + `8` URLs):
- **True Positives (TP):** 18 / 18 suspicious samples
- **True Negatives (TN):** 11 / 11 legitimate/educational negative controls
- **False Positives (FP):** 0 (`FPR = 0.00`)
- **False Negatives (FN):** 0 (`FNR = 0.00`)
- **Precision:** `1.00` | **Recall:** `1.00` | **F1 Score:** `1.00`
- **Per-Language Coverage:** Bangla, Banglish, English, and Mixed samples all matched expected rule IDs with zero false positives on educational OTP warnings or legitimate MFS receipts.

## Caveat
Perfect scores on a 29-sample synthetic corpus reflect rule-contract correctness, not generalisation to unseen adversarial scams in production.
