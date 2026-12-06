# SAJAG (সজাগ) — Legal, Privacy, Security & Trust Decision Brief

**Date:** 2026-12-06  
**Recommendation:** **CONDITIONAL GO**

---

## 1. Key Findings & Legal Clarifications

1. **Statutory Clarity Achieved:** Bangladesh enacted the **Personal Data Protection Act, 2026 (Act No. 63 of 2026)** (Gazette **April 10, 2026**, evolving from Ordinance No. 61 of 2025) and the **Cyber Security Act, 2026 (Act No. 81 of 2026)** (Gazette **April 10, 2026**, replacing Ordinance No. 25 of 2025).
2. **Bangladesh Bank Cybersecurity Framework v1.0 (BRPD Circular No. 02, March 29, 2026):** Verified compliance deadline is **December 31, 2026** for Banks, FIs, MFSPs, PSPs, and PSOs—governing SAJAG as a third-party vendor in Horizon 3 (`Gate D`).
3. **Critical Restrictions:** SAJAG is **not** yet legally compliant merely by drafting policies; local legal counsel review of `LEGAL_REVIEW_QUESTIONS.md` is mandatory before **Gate B (Closed Pilot)**.

---

## 2. Recommendation: **CONDITIONAL GO**

Proceed to **Stage 3 (PRD, API & Database Schema Design — Gate G1)** under these binding conditions:
1. Enforce **zero raw retention** and **in-memory OTP/PIN redaction** from day one of implementation.
2. Keep MVP URL checking **reputation-first static** (or strictly isolated outside Vercel/Neon with full SSRF controls).
3. Obtain **qualified Bangladesh legal counsel sign-off** on *Act No. 63 of 2026* cross-border/consent rules and defamation/appeal procedures before collecting real user data (**Gate B**).
4. Complete an **independent VAPT / SSRF audit** before public launch (**Gate C**).
