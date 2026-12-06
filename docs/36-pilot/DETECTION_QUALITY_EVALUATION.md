# Detection Quality Evaluation (Pilot Framework)

## 1. Methodology
- Separate curated reference dataset evaluation (blinded dual-reviewer ground truth: `confirmed_scam`, `suspicious`, `legitimate`, `insufficient_evidence`) from participant satisfaction scores.
- Never combine detection accuracy and user-perceived usefulness into a single figure.

## 2. Phase A Internal Alpha Synthetic Benchmark (`tests/unit/pilot-benchmark.test.ts`)
- **Sample:** 10 synthetic scenarios (`5` scam/suspicious, `5` legitimate) across Bangla, Banglish, English, Mixed, and URLs.
- **Guardrail:** `0` false positives (`fp = 0`, `tn = 5`) on legitimate bank/delivery/personal/government controls; `tp >= 4`, `fn <= 1`.
