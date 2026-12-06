# Detection Engine Final Refinement — SAJAG

## 1. Component Review (`rules-1.0.0` / `fusion-1.0.0`)
- **Rule-Based Detection (`src/server/detection/`):** Verified `7/7` tests; zero unvalidated rule mutations applied.
- **ML Classification (`tests/unit/ml-pipeline.test.ts`):** Fail-safe behavior verified when ML is disabled; retraining remains deferred until consented Bangladesh field data exists.
- **Threat Intelligence (`src/server/intelligence/`):** Provenance, verification status, expiration, revocation (`retracted`), and appeal/correction routes verified; unverified user reports cannot auto-publish.
- **Evidence Fusion & Verdicts (`src/server/fusion/`, `src/server/verdict/`):** Deduplication, contradictory-signal caution, 4-verdict taxonomy (`likely_scam`, `suspicious`, `no_red_flags`, `cant_tell`), and safe failure (`cant_tell` / error rather than reassuring `no_red_flags`) remain intact.
