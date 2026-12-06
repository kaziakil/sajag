# SAJAG (সজাগ) — Data Risk Register

*(Uses `1–5` Likelihood × Impact scoring consistent with `docs/01-governance/RISK_REGISTER.md`.)*

| Risk ID | Risk & Description | L | I | Score | Mitigation & Contingency | Go/No-Go Condition? |
| :--- | :--- | :---: | :---: | :---: | :--- | :---: |
| **DRSK-01** | **Unauthorised PII / OTP / Credential Retention:** Real OTPs, PINs, or phone numbers leak into datasets or logs. | 4 | 5 | **20** | Never log raw inputs; automated regex/NER PII redaction before secondary storage; immediate purge contingency. | **Yes (Go/No-Go)** |
| **DRSK-02** | ***PDPO 2025* / Cross-Border Non-Compliance:** Hosting or secondary training violates consent or cross-border rules. | 3 | 5 | **15** | Zero raw retention by default; separate opt-in consent; local legal counsel sign-off before real data collection. | **Yes (Go/No-Go)** |
| **DRSK-03** | **Dataset License Violation (`CC BY-NC` / Non-Commercial Feeds):** Using academic datasets or OpenPhish/Safe Browsing in a commercial H3 service. | 4 | 4 | **16** | Maintain strict license ledger; isolate non-commercial datasets to R&D; migrate to commercial feeds (Web Risk) before H3. | **Yes (for H3)** |
| **DRSK-04** | **Lack of Legitimate BD MFS/Bank Examples:** High false-positive rate on real bKash/Nagad SMS destroys user trust. | 4 | 4 | **16** | Collect consented benign financial templates + verified brand allowlists; route uncertain cases to `Can't tell`. | **Yes (for Alpha)** |
| **DRSK-05** | **Banglish & Code-Mixed Scarcity:** Models fail on informal romanised Bangla spelling variations. | 4 | 3 | **12** | Prioritise deterministic rules + consented Banglish collection + adversarial spelling perturbation tests. | No (mitigated via rules) |
| **DRSK-06** | **Campaign & Duplicate Leakage:** Near-identical scam templates appear in both train and test sets, inflating scores. | 4 | 4 | **16** | Campaign-aware + near-duplicate clustering prior to train/test splitting. | No (engineering control) |
| **DRSK-07** | **Dataset Poisoning / Malicious User Reports:** Bad actors spam reports to flag legitimate numbers/URLs. | 3 | 4 | **12** | Rate limiting, never auto-verify by report count, human moderation + appeal workflow. | No (moderation control) |
| **DRSK-08** | **Synthetic-Data Overreliance:** Synthetic examples mask real-world distribution gaps. | 3 | 4 | **12** | Tag `is_synthetic = true`; exclude synthetic samples from headline evaluation metrics. | No (governance control) |
