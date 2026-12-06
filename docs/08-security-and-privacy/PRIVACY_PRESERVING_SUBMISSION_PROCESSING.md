# SAJAG (সজাগ) — Privacy-Preserving Submission Processing

**Date:** 2026-12-06

---

- **Multi-Layer Redaction (Never Rely on Client Alone):**
  1. *Client UI:* Prominent Bangla/EN warning never to paste OTPs, PINs, passwords, or full account numbers.
  2. *API Boundary (Mandatory):* In-memory regex/heuristic masking (`[REDACTED_OTP]`, `[REDACTED_PIN]`, `[REDACTED_PHONE]`, `[REDACTED_ACCOUNT]`) runs **immediately** before rules/ML, error handlers, or consented `scam_reports` persistence.
  3. *Before External Calls / Research Export:* Double-pass redaction + human verification; never assume regex catches 100% of PII.
- **Zero Raw Logging & Zero Analytics Leakage:** Raw text never enters Vercel logs, Sentry events, or `analytics_events`.
- **Consent Separation:** Basic check = transient (0s retention); Report = `consent_moderation`; Research/ML = separate unchecked-by-default opt-in (`Act No. 63 of 2026` counsel review pending).
