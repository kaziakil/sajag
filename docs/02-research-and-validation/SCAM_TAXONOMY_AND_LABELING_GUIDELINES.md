# SAJAG (সজাগ) — Scam Taxonomy & Labelling Guidelines

**Date:** 2026-12-06

---

## 1. Extensible Scam Taxonomy (v1)

| Primary Category | Subcategories |
| :--- | :--- |
| `mfs_impersonation` | Fake bKash, Nagad, Rocket support; fake "wrong send" alerts |
| `financial_phishing` | Fake bank verification, account suspension, card/KYC update |
| `credential_theft` | Explicit OTP, PIN, password, or NID harvesting |
| `payment_fraud` | Fake TrxID/payment confirmation, fake refund requests |
| `job_scam` | Fake recruitment, Telegram/WhatsApp task-deposit traps, registration fees |
| `investment_scam` | Guaranteed-return crypto/trading/Ponzi schemes |
| `prize_scam` | Fake lottery, reward, or giveaway claims |
| `delivery_scam` | Fake courier/customs clearance fee demands |
| `govt_impersonation` | Fake CIRT, police, tax, or ministry notices |
| `marketplace_fraud` | F-commerce advance-payment or fake-seller scams |
| `malicious_url` | Phishing links, lookalike domains, sideloaded APK malware |
| `legitimate` | Genuine MFS/bank alerts, delivery updates, promos, normal chat |

---

## 2. Multi-Level Classification Labels

Never force ambiguous messages into a binary `scam / legitimate` split:
1. **`scam`** — Clear fraudulent intent or verified scam indicator.
2. **`legitimate`** — Verified benign communication.
3. **`suspicious_ambiguous`** — Concerning signals (e.g., urgency + unfamiliar link) without definitive proof.
4. **`unknown_unverifiable`** — Lacks sufficient context to verify.
5. **`insufficient_evidence`** — Fragmented text (e.g., *"Call me urgently"*) with no verifiable indicator.

Every labelled record must also capture: `language` (`bn`, `banglish`, `en`, `code_mixed`), `channel`, `impersonated_brand`, `evidence_source`, `verification_status`, and `confidence`.
