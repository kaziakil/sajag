# SAJAG (সজাগ) — Data Privacy & Legal Governance

**Date:** 2026-12-06  
**Note:** Summarises verified 2025–2026 legal obligations for engineering planning; **qualified Bangladesh legal counsel review is mandatory before collecting real user data or publishing threat indicators.**

---

## 1. Never-Collect & Privacy-by-Design Rules

SAJAG must **never** intentionally collect or retain:
- PINs, actual OTP values, passwords, auth tokens, or full bank/MFS account numbers.
- Raw user submissions from basic checks (transient in-memory processing only; zero application logging of raw inputs).

---

## 2. Safeguards & Separation of Data

1. **Automated PII Redaction:** Strip phone numbers (`01XXXXXXXXX`), NID/account digits, emails, and URL query tokens before any consented secondary storage.
2. **Operational vs. Research Isolation:** Keep transient check logs (metadata-only) strictly separated from consented research/training collections and public threat-intelligence tables.
3. **Consent, Retention & Deletion:** Explicit opt-in consent for secondary research use; time-bounded retention policies; verifiable deletion-request workflow.
4. **Access Control & Encryption:** TLS in transit, managed encryption at rest (Neon/Vercel), RBAC (`moderator`/`admin`) for any curated dataset, and immutable audit logs.

---

## 3. Applicable Bangladesh Legal Framework (For Counsel Review)

- **Personal Data Protection Ordinance, 2025 (Ordinance No. 61 of 2025):** Extraterritorial reach; mandates lawful consent-based processing, strict sensitive/financial data safeguards, breach notifications, and cross-border transfer compliance (critical for Vercel + Neon hosting).
- **Cyber Security Act, 2026 / Ordinance, 2025:** Governs cyber fraud, digital tampering, and CERT coordination.
- **Defamation & Licensing:** Publicly labelling disputed phone numbers/domains creates defamation risk; third-party feeds (OpenPhish, URLhaus, Google Safe Browsing) carry strict non-commercial terms.
