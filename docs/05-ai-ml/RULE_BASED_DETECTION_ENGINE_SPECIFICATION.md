# SAJAG (সজাগ) — Rule-Based Detection Engine Specification

**Date:** 2026-12-06

---

## 1. Rule Categories & Representative Rules (v1)

| Rule ID | Category | Trigger & Evidence | Severity | False-Positive Guard |
| :--- | :--- | :--- | :---: | :--- |
| `RULE-CRED-001` | Credential Harvesting | Requests OTP, PIN, password, or secret code (`otp`, `pin`, `পিন`, `ওটিপি`, `কোড দিন`) | **High** | Ignore benign *"Do NOT share OTP"* security warnings via negation check |
| `RULE-IMP-001` | Impersonation | Mentions bKash/Nagad/Rocket/Bank/Govt + unofficial action/link/personal number | **High** | Suppress if domain matches verified BD allowlist (`bkash.com`, `nagad.com.bd`) |
| `RULE-URG-001` | Urgency & Pressure | Account suspension/block threat + immediate deadline (`বন্ধ হবে`, `suspended`, `24 hours`) | **Medium** | Requires co-occurrence with action/link/credential request for `Likely scam` |
| `RULE-FIN-001` | Financial Manipulation | Advance/registration/customs/processing fee (`registration fee`, `খরচ পাঠান`, `VIP task`) | **High** | Exclude legitimate merchant invoices without task/prize lures |
| `RULE-URL-001` | Suspicious URL | Brand-lookalike domain, Punycode confusable, `.apk` download, or IP literal | **High** | Check BD official allowlists first |

## 2. Rule Governance & Correlation
- **Correlated Signals:** Multiple rules in the *same* category (e.g., two urgency phrases) are deduplicated per category—never naïvely summed.
- **Lifecycle:** Rules are version-controlled in Git (`ruleset_versions`), unit-tested against benign BD SMS fixtures, and require owner/lead review before production activation.
