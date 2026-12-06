# SAJAG (সজাগ) — Privacy-by-Design Framework

**Date:** 2026-12-06

---

## 1. 14-Stage Data Lifecycle & Minimisation Controls

| Lifecycle Stage | Data Handled | Necessity & Retention | Privacy Control |
| :--- | :--- | :--- | :--- |
| **1–2. Open & Submit** | Pasted text/URL only (no account, name, phone, location, or contacts) | Transient | Zero-login checking; no device/contact-list permissions |
| **3–4. Validate & Redact** | Zod validation + in-memory regex redaction of OTP/PIN/passwords/phones | Immediate in-memory strip | **Never** log raw submitted text or sensitive fields |
| **5–6. Analyse & Verdict** | Redacted features → Rules/Allowlists (+ optional ML) | Transient (`Cache-Control: no-store`) | No public caching of user-specific results |
| **7–8. Results & Feedback** | Optional aggregate usefulness vote (thumbs up/down) | Anonymous metric only | No link to raw message |
| **9–10. Optional Report** | Redacted message/URL + **explicit separate consent** | Short-lived moderation queue | Automated PII check before queue insertion |
| **11–14. Intel, Research & Deletion** | Verified indicators or double-annotated corpus | Time-bounded + appeal/delete | Strict separation of operational, research, and public tables |

---

## 2. Never-Collect & Accidental-Submission Safeguards

- SAJAG **never** requests OTPs, PINs, passwords, auth tokens, or full bank/MFS account numbers.
- If a user accidentally pastes a 4–6 digit OTP or PIN alongside a message, the Stage 3 pre-processor immediately masks it (`[REDACTED_OTP]`) **before** any downstream processing, error reporting, or consented storage.
