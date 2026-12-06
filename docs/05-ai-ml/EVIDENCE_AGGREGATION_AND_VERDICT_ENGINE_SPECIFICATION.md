# SAJAG (সজাগ) — Evidence Aggregation & Verdict Engine Specification

**Date:** 2026-12-06

---

## 1. Evidence Combination Rules
1. Separate **verified intelligence**, **deterministic rules**, **ML predictions**, and **missing/timed-out sources**.
2. Deduplicate correlated signals within the same category (`BR-RES-004`).
3. **Never** invent arbitrary numerical score thresholds without empirical calibration on labelled BD data; **never** expose raw model probabilities to end users.

## 2. Representative Verdict Decision Table

| Rule Signals | Threat Intel | ML *(Stage B+)* | Context / Health | Final Verdict |
| :--- | :--- | :--- | :--- | :--- |
| `CREDENTIAL_REQUEST` + `BRAND_IMPERSONATION` | Any | Any | Healthy | **`Likely scam`** |
| Any | `VERIFIED_PHISHING_DOMAIN` | Any | Healthy | **`Likely scam`** |
| Urgency / Advance-fee (`RULE-URG` / `RULE-FIN`) | `no_match` | Benign or Unavailable | Healthy | **`Suspicious`** |
| Benign allowlist match + Suspicious wording | `BD_ALLOWLIST` | Any | Healthy | **`Suspicious` (`CONFLICTING_SIGNALS`)** |
| None | `feed_unavailable` | Unavailable | Degraded | **`Can't tell`** |
| Too short (<10 meaningful chars) / Unsupported script | Any | Any | Incomplete | **`Can't tell`** |
| None | `no_match` / `BD_ALLOWLIST` | Benign (calibrated) | Sufficient | **`No red flags found`** *(+ Non-Guarantee Disclaimer)* |
