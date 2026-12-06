# Verdict Evaluation Dataset

## Composition (`src/server/detection/corpus.ts` & `tests/unit/verdict-engine.test.ts`)
- **29 synthetic samples** (`21` messages + `8` URLs) across `likely_scam`, `suspicious`, `no_red_flags_found`, plus synthetic edge cases for `cant_tell` (failed analysis, partial rule failure, insufficient context, contradictory evidence), plain `http://`, and single-anomaly URLs.
- **Languages Covered:** Bangla, Banglish, English, and Mixed Bangla-English.
