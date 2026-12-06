# Bangla, Banglish & Localisation QA

## 1. Findings & Defect Fix
- **Defect Caught & Fixed (`DEF-QA-002`):** In `android-app/src/core/security/validators.ts`, `\bপিন\b` failed to match Bengali characters because JS `\b` only matches ASCII word boundaries. Fixed by separating ASCII keyword word-boundary matching from Bengali substring matching (`/(পিন|ওটিপি|পাসওয়ার্ড)/`), verified by regression test in `android-app/tests/android-app.test.ts`.
- **Consistency:** Bangla and English verdict labels and explanations map 1:1 to the same 4-verdict taxonomy across web (`src/lib/localization/dictionary.ts`) and Android (`android-app/src/core/localisation/i18n.ts`).
