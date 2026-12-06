# False Negative Analysis — SAJAG

## 1. Synthetic Baseline Result
- Synthetic phishing, MFS impersonation, OTP/PIN harvesting, and suspicious URL test cases in `pilot-benchmark.test.ts` and `release-candidate-benchmark.test.ts` triggered expected rules and `likely_scam` / `suspicious` verdicts.

## 2. High-Impact Real-World False-Negative Watchlist (For Stage B/C)
- Novel Banglish phonetic spellings and zero-width/homoglyph Unicode obfuscations
- Newly registered lookalike domains or multi-hop URL shorteners absent from verified threat intel
- Conversational social-engineering scripts (fake job offers, investment/referral groups) that omit explicit OTP/PIN keywords
- **Guardrail:** Single missed field cases must be converted into reproducible regression tests before any rule recalibration (`PILOT_CHANGE_CONTROL_REGISTER.md`).
