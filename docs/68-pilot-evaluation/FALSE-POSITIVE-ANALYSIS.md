# False Positive Analysis — SAJAG

## 1. Synthetic Baseline Result
- `tests/unit/release-candidate-benchmark.test.ts` and `tests/unit/pilot-benchmark.test.ts` recorded **0 false positives** across synthetic legitimate Bangla, Banglish, English, and mixed-script messages/URLs.

## 2. High-Impact Real-World False-Positive Watchlist (For Stage B)
Because real-world bank/MFS notifications vary across institutions and promotional templates, Stage B field evaluation must specifically audit:
- Genuine bKash / Nagad / Rocket / Upay transaction & OTP SMS
- Authentic bank alerts, e-commerce delivery SMS, government service notices, and genuine job postings
- **Why Critical:** A false positive on a genuine financial SMS erodes user trust and may cause missed legitimate transactions.
