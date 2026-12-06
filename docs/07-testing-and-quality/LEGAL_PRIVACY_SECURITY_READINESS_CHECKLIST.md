# SAJAG (সজাগ) — Legal, Privacy & Security Readiness Gates

**Date:** 2026-12-06  
*(A drafted policy alone is **not** proof of an implemented control.)*

| Gate | Stage | Mandatory Blocking Controls & Evidence Required | Approval |
| :--- | :--- | :--- | :---: |
| **Gate A: Internal Prototype** | Stage 4–5 | Synthetic/non-sensitive test data only; Zod validation; zero raw logging; `Cache-Control: no-store`; `server-only` secrets isolation. | Technical Lead |
| **Gate B: Closed Pilot** | Stage 7a | **Bangladesh legal counsel review** of *Act No. 63 of 2026*; published Privacy Policy, Terms & Consent Notice (Bangla/EN); in-memory OTP/PIN redactor tested; Upstash rate limiting; Sentry PII scrubbing; MFA on admin/mod accounts; Incident Response SOP. | **Project Owner** |
| **Gate C: Public Launch** | Stage 7b | **Independent VAPT / SSRF security audit** (Gate G4); Data Retention, Deletion & Appeal/Correction workflows operational; Threat-Intel Publication Policy active (if publishing); WCAG 2.2 AA & CWV targets met; verified non-commercial license isolation. | **Project Owner (G4/G5)** |
| **Gate D: Institutional Integration** | Horizon 3 | Compliance readiness for **Bangladesh Bank Cybersecurity Framework v1.0** vendor-management & VAPT controls; signed **DPA + Data Sharing Agreement + SLA**; commercial threat-intel licenses (e.g., Google Web Risk / Spamhaus); annual security audit. | **Project Owner + Partner** |
