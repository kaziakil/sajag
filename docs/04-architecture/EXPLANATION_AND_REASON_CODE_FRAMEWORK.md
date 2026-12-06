# SAJAG (সজাগ) — Explanation & Reason-Code Framework

**Date:** 2026-12-06

---

## 1. Template-First vs. LLM Explanations

- **MVP Decision:** Use **versioned, deterministic Bangla/English explanation templates** mapped directly to emitted `reason_code`s.
- **Why:** Zero hallucination risk, <1ms latency, zero third-party LLM data-transfer risk under *PDPO 2025*, and 100% consistent non-judgmental Bangla tone. LLMs are **not** needed for MVP explanations.

---

## 2. Versioned Reason-Code Catalogue (v1)

| Reason Code | Trigger Meaning | User-Facing Guidance Summary |
| :--- | :--- | :--- |
| `CREDENTIAL_REQUEST` | Asks for OTP, PIN, password, or secret code | Official banks/MFS never ask for OTP/PIN. Do not share it. |
| `URGENT_PAYMENT_REQUEST` | Pressures immediate MFS transfer / advance fee | Pause; verify independently before sending money. |
| `BRAND_IMPERSONATION` | Claims to be bKash/Nagad/Rocket/bank/govt from unofficial pattern | Contact official helpline (`16247`, `16167`, `16236`). |
| `VERIFIED_PHISHING_DOMAIN` | Matches verified phishing/malware threat intel | Do not open link or enter credentials. |
| `SUSPICIOUS_URL` | Lookalike domain, IP literal, URL shortener, or `.apk` download | Avoid tapping; check official domain directly. |
| `KNOWN_SCAM_PATTERN` | Matches documented BD job/task/lottery/parcel script | Treat as high risk; never pay "unlock/clearance" fees. |
| `UNVERIFIED_PHONE_REPORTS` | *(H2+)* Number has unverified community reports | Caution advised; report count alone is not proof. |
| `CONFLICTING_SIGNALS` | Mix of benign and concerning indicators | Verify directly with the sender/institution. |
| `INSUFFICIENT_CONTEXT` | Too short, fragmented, or service degraded | Share full message context or verify via official channel. |
