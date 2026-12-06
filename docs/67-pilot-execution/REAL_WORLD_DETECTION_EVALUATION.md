# Real-World Detection Evaluation — SAJAG

## 1. Live Field Data Status
- **Live Field Detection Data:** **Blocked (`Gate C/D/E` pending)** — Zero real-world participant submissions collected.

## 2. Synthetic Baseline Verified (`v1.0.0-rc.1`)
- `tests/unit/pilot-benchmark.test.ts` and `tests/unit/release-candidate-benchmark.test.ts` pass on synthetic Bangla, Banglish, and English inputs with zero false positives on legitimate test cases.

## 3. Field Evaluation Rules (Upon Stage B Activation)
- Maintain strict separation between: ML prediction, rule output, threat-intel match, final verdict, user feedback, expert review, and verified ground truth.
- Stratify Precision, Recall, F1, Macro F1, FPR (especially legitimate bank/MFS/delivery notices), FNR, and `cant_tell` rate by language (`BN`, `Banglish`, `EN`, `Mixed`) and category.
- **No Auto-Updates:** Never auto-modify production rules/models from single feedback items; follow `PILOT_CHANGE_CONTROL_REGISTER.md`.
