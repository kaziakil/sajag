# 13 — Localisation Implementation

**Work Package:** `ST06-PH16-WP01`  
**Implementation:** `src/lib/localization/context.tsx`, `src/lib/localization/dictionary.ts`

- Bangla (`bn`) is the default language (`<html lang="bn">`), with instant English (`en`) switching via `LocaleProvider` and header language switcher.
- All core verdict concepts (`Likely scam`, `Suspicious`, `No red flags found`, `Can't tell`, OTP, PIN, Phishing, Verification, Reporting) have natural Bangla and English copy.
