# 12 — Synthetic Evaluation Dataset

**Work Package:** `ST06-PH20-WP01`  
**Implementation:** [src/server/detection/corpus.ts](../../src/server/detection/corpus.ts)

Provides `SYNTHETIC_MESSAGE_CORPUS` and `SYNTHETIC_URL_CORPUS` containing synthetic scam examples, legitimate MFS/bank notifications, educational OTP warnings, Banglish messages, Punycode/IDN URLs, and shortened URLs — with zero real personal data or live malicious links. Synthetic metrics are never misrepresented as real-world prevalence.
