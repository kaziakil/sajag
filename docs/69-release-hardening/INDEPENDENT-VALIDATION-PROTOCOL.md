# Independent Validation Protocol — SAJAG

> [!NOTE]
> Independent external reviewers have **not** yet executed this protocol (`INDEPENDENT-VALIDATION-RESULTS.md` intentionally omitted). Automated internal benchmarks (`pilot-benchmark.test.ts`, `release-candidate-benchmark.test.ts`) are classified strictly as **internal synthetic validation**.

## 1. Protocol Requirements for Stage B/C External Review
1. **Reviewer Independence:** Evaluators must not be the authors of `src/server/detection/` rules or `src/server/verdict/` policies.
2. **Held-Out Evaluation Set:** Consented or synthetic scenarios stratified across Bangla, Banglish, English, and Mixed-script inputs (legitimate bank/MFS/delivery/job notices vs. MFS impersonation, OTP/PIN phishing, fake jobs, lookalike/shortened URLs, ambiguous cases).
3. **Metrics & Calibration:** Precision, Recall, F1, Macro F1, Confusion Matrix, FPR, FNR, `cant_tell` rate, and latency — reported per language and category without claiming national-level representativeness from small cohorts.
4. **Disagreement Adjudication:** Two-reviewer consensus with `insufficient_evidence` preserved for genuinely ambiguous cases.
