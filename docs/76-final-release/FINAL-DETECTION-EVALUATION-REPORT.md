# Final Detection Evaluation Report — SAJAG (`rules-1.0.0` / `fusion-1.0.0`)

- **Verified Synthetic Baseline:** `7` core detection/verdict/benchmark files (`31/31` tests passing) across Bangla, Banglish, English, mixed-script messages, and URLs, with zero false positives on synthetic holdouts.
- **Verdict Policy Verified:** Only `likely_scam`, `suspicious`, `no_red_flags`, and `cant_tell` are emitted (`verdict-engine.test.ts`); failed analysis never returns `no_red_flags`; unverified reports cannot auto-publish; ML retraining remains deferred.
- **Honest Dataset Limitation:** Real-world Bangladesh field Precision, Recall, Macro F1, and FPR/FNR are **unmeasured** until Owner-approved Stage B Closed Alpha collects consented field samples. SAJAG does not claim universal detection accuracy.
