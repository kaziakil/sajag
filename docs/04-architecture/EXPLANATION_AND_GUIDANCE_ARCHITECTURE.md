# SAJAG (সজাগ) — Explanation & Guidance Architecture

**Date:** 2026-12-06

---

## 1. Deterministic Template Mapping
- Detection engines emit structured `reason_code`s (`CREDENTIAL_REQUEST`, `URGENT_PAYMENT_REQUEST`, `BRAND_IMPERSONATION`, `VERIFIED_PHISHING_DOMAIN`, `SUSPICIOUS_URL`, `KNOWN_SCAM_PATTERN`, `CONFLICTING_SIGNALS`, `INSUFFICIENT_CONTEXT`).
- The **Explanation Module** resolves each `reason_code` against versioned Bangla (`bn`) and English (`en`) templates—guaranteeing that user-facing text **never** invents unverified evidence or claims `"Safe"`.
- **Action Cards:** Automatically attach proportionate steps (e.g., *"Do not share OTP/PIN"*, *"Call bKash 16247 / Nagad 16167"*, or *"Report at scamcheck.gov.bd / 999"*).
