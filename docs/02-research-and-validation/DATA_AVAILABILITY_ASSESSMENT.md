# SAJAG (সজাগ) — Data Availability & Language Coverage Assessment

**Date:** 2026-12-06

---

## 1. Inventory of Required Data Categories

1. **Scam Messages:** MFS impersonation (bKash/Nagad/Rocket), bank phishing, OTP/PIN harvesting, fake payment/refund SMS, job/Telegram task traps, investment/loan apps, parcel/customs, govt impersonation.
2. **Legitimate Messages (Critical for False-Positive Control):** Real MFS transaction alerts, bank OTP/security alerts (with OTP values redacted/synthetic), delivery updates, legitimate job/promo SMS. *Without benign samples, false-positive rates cannot be measured.*
3. **URL & Domain Intelligence:** Phishing/APK links, lookalike domains, official BD bank/MFS/govt allowlists.
4. **Phone-Number Intelligence (Deferred H2+):** Officially published support numbers vs. user-reported numbers (subject to spoofing, SIM recycling, and defamation limits).
5. **Contextual Data:** Official brand names, verified domains, common Bangla/Banglish scam phrases.

---

## 2. Key Availability Gaps

- **Gap 1 — Authentic Real-World Legitimate BD Financial SMS:** Public datasets rarely include enough real, varied bKash/Nagad/bank transactional templates to test false positives rigorously.
- **Gap 2 — Informal Banglish & Spelling Variations:** Banglish lacks standardised spelling (e.g., *"bkash acct block hobe"*, *"pin din"*, *"tk pathan"*); multilingual transformers trained on standard Bengali script underperform on romanised Banglish.
- **Gap 3 — Live Bangladesh Phishing URLs:** Global feeds (PhishTank/OpenPhish) under-index short-lived Facebook/SMS links targeting Bangladesh.
- **Gap 4 — Verified Phone-Number Reputation:** No open, legally safe, up-to-date Bangladesh scam-number dataset exists; report counts alone are unreliable due to SIM recycling and malicious reporting.
