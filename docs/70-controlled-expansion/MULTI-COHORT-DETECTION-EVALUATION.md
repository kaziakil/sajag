# Multi-Cohort Detection Evaluation — SAJAG

- **Live Multi-Cohort Field Data:** **0 records (Expansion not activated)**.
- **Preserved Synthetic Baseline (`v1.0.0-rc.1`):** `rules-1.0.0` / `fusion-1.0.0` (`31/31` detection/verdict tests passing across `preprocessing`, `rule-engine`, `ml-pipeline`, `unified-fusion`, `verdict-engine`, `pilot-benchmark`, and `release-candidate-benchmark`).

## Cohort Evaluation Protocol (When Active)
- Stratify Precision, Recall, F1, Macro F1, FPR, FNR, `cant_tell` rate, and latency separately by **Cohort**, **Language** (`BN`, `Banglish`, `EN`, `Mixed`), **Category**, and **Message vs. URL**.
- Investigate legitimate bank/MFS/OTP false positives immediately; never attribute cohort differences to model drift without controlling for language/category mix.
