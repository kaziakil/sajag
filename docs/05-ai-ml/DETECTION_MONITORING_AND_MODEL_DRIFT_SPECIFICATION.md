# SAJAG (সজাগ) — Detection Monitoring & Model Drift Specification

**Date:** 2026-12-06

---

- **Operational Metrics (Non-PII):** Checks processed, verdict distribution (`Likely scam`, `Suspicious`, `No red flags found`, `Can't tell`), rule-trigger rates, external feed availability, p50/p95 latency, and unknown/unsupported script share.
- **Quality & Drift Metrics:** Incorrect-verdict user feedback rate, human-moderator disagreement rate, per-language verdict shift (detecting Banglish drift), indicator dispute/correction rate, and stale feed alerts.
- **Privacy Rule:** Zero raw user submissions or OTP/PIN values ever enter monitoring dashboards or logs.
