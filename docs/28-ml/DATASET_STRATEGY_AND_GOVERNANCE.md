# Dataset Strategy and Governance

## Current Readiness (`ml/data/synthetic_scam_corpus.jsonl`)
- **Total Samples:** 36 synthetic, redacted records (`is_synthetic: true`, `ds-0.1.0-synthetic`).
- **Governance:** Zero OTPs/PINs/NIDs included; raw user submissions remain isolated in `scam_reports` until explicit moderation & consent approval.
- **Suitability:** Pipeline verification and baseline experimentation only; NOT representative of real-world prevalence.
