# Synthetic Detection Test Corpus

## Dataset Composition (`src/server/detection/corpus.ts`)
- **Total Synthetic Samples:** **29** (21 messages + 8 URLs)
  - **Development Split (`dev`):** 11 messages (7 suspicious, 4 negative controls) + 4 URLs (3 suspicious, 1 official)
  - **Held-Out Evaluation Split (`heldout`):** 10 messages (6 suspicious, 4 negative controls) + 4 URLs (2 suspicious, 2 official/long)
- **Languages Covered:** Bangla, Banglish, English, and Mixed Bangla-English.
- **Categories Covered:** MFS impersonation, bank impersonation, OTP/PIN disclosure, social engineering urgency, job fee, prize/lottery, government impersonation, delivery fee, guaranteed investment, plus negative controls (educational OTP warnings, legitimate receipts, personal messages, official domains).
- **Limitation:** This is a small synthetic corpus built for deterministic regression verification; it does not represent real-world Bangladesh scam prevalence.
