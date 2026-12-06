# SAJAG (সজাগ) — Adversarial Robustness & Abuse Protection

**Date:** 2026-12-06

---

- **Input Evasion Defences:** Unicode `NFC` + zero-width/confusable normalisation, spacing collapse (`O T P`), Punycode lookalike checks, Banglish phonetic variants, and 3–5 character n-gram features.
- **Prompt Injection Defence:** Submitted text is **untrusted data**, never executed as instructions; deterministic rules remain immune to embedded overrides.
- **Data-Poisoning & Report-Spam Defences:** Upstash Redis rate limiting, near-duplicate clustering, `user_reported` non-publication (`BR-REP-01`), human moderation, and isolated `frozen_test` sets.
