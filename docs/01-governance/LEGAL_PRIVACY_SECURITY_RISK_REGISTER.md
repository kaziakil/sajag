# SAJAG (সজাগ) — Legal, Privacy, Security & Trust Risk Register

*(Scoring: `1–5` Likelihood × Impact = `1–25`.)*

| Risk ID | Category | Description | L | I | Score | Mitigation & Contingency | Residual | Owner |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :---: | :--- |
| **LPS-01** | **Legal** | **Non-Compliance with *Personal Data Protection Act, 2026* (Act No. 63 of 2026) / Cross-Border Hosting:** Unconsented processing or Vercel/Neon transfer violations. | 3 | 5 | **15** | Zero raw retention by default; separate opt-in consent; mandatory legal counsel review before Gate B. | Low–Med | Project Owner |
| **LPS-02** | **Privacy** | **OTP / PIN / PII Exposure in Logs or Reports:** Users paste secrets into checker. | 4 | 5 | **20** | In-memory regex redaction before processing; zero raw submission logging; Sentry scrubbing + purge SOP. | Low | Tech Lead |
| **LPS-03** | **Legal / Trust** | **Defamation / False Fraud Accusation:** Legitimate business or recycled number labelled `"Likely scam"`. | 3 | 5 | **15** | Defer phone intel to H2; human moderation before any public intel; immediate dispute/takedown SLA. | Low–Med | Moderator / Owner |
| **LPS-04** | **Security** | **SSRF via Live URL Inspection:** Malicious URL probes internal VPC or cloud metadata. | 4 | 5 | **20** | Reputation-first static MVP; isolate any live fetcher outside Vercel/Neon with IP blocklist & DNS revalidation. | Low | Tech Lead |
| **LPS-05** | **Security** | **Admin / Moderator Account Takeover:** Attacker modifies threat intel or accesses reports. | 2 | 5 | **10** | Mandatory MFA, RBAC, short sessions, immutable audit logs. | Low | Security Lead |
| **LPS-06** | **Security / Abuse** | **API Abuse, DoS & Malicious Report Flooding:** Bots exhaust quotas or poison moderation queue. | 4 | 3 | **12** | Upstash Redis rate limiting, payload caps, never auto-verify by report count. | Low–Med | Tech Lead |
| **LPS-07** | **Trust / Legal** | **Misleading Verdict Comprehension (`No red flags` read as `"Safe"`):** Users suffer loss & blame SAJAG. | 3 | 4 | **12** | Never use `"Safe"`; prominent limitation notice; usability comprehension testing (`EXP-B`). | Low–Med | Product / UX |
| **LPS-08** | **Compliance (H3)** | **Bangladesh Bank Cybersecurity Framework v1.0 Vendor Failure:** Fails bank/MFS vendor audit. | 3 | 4 | **12** | Align Gate D controls with NIST/ISO/BB v1.0 (Dec 31, 2026 deadline) & VAPT before institutional pilots. | Low–Med | Owner / Security |
