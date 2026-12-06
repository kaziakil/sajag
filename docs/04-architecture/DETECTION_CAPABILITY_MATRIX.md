# SAJAG (সজাগ) — Detection Capability Matrix

**Date:** 2026-12-06

| Capability | Technical Feasibility | Data Readiness | Complexity | Risk | Recommendation |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **MFS & Bank Impersonation Text** | High | Moderate (open SMS + synthetic; needs benign BD SMS) | Low–Med | False positives on real bKash SMS | **Include in MVP (Rules + Intel → ML)** |
| **OTP / PIN / Credential Solicitation** | High | High (clear structural patterns) | Low | Low | **Include in MVP (Deterministic Rules)** |
| **Job / Task-Deposit & Investment Lures** | High | Moderate | Low–Med | Ambiguous legitimate job ads | **Include in MVP (Rules + `Suspicious` tier)** |
| **Static URL & Lookalike Domain Analysis** | High | Moderate (official BD allowlists + PhishTank) | Low–Med | Missed brand-new local URLs | **Include in MVP (Reputation-First)** |
| **Live URL Fetching & Redirect Inspection** | Moderate | N/A | **High** (SSRF/DNS rebinding) | **Critical (SSRF)** | **MVP only via strict isolated worker; otherwise defer to H2** |
| **Phone-Number Intelligence** | Low–Mod | **Low** (no clean BD dataset) | High (moderation/appeals) | **High (Defamation, SIM recycling)** | **Defer to Horizon 2 (`DEC-015`)** |
| **Screenshot OCR (Bangla + Mixed)** | Moderate | Low | High (compute + PII) | High PII leak; duplicates `scamcheck.gov.bd` | **Defer to Horizon 2 (`DEC-015`)** |
| **Live Voice / Call Scam Detection** | Low (Web) | Very Low | Very High | Requires telco/OS access | **Exclude from Web MVP** |
