# SAJAG (সজাগ) — Trust, Privacy, Help & About Wireframes (`TRS-001`–`TRS-004`)

| Field | Value |
| --- | --- |
| **Screen IDs** | `TRS-001` (`/about`), `TRS-002` (`/privacy`), `TRS-003` (`/about#faq`), `TRS-004` (`/contact`) |

---

## 1. Screen Structure (`65ch` Readable Single Column)

- **`TRS-001` About & How SAJAG Works (`/about`):**
  1. Independent public-interest mission (explicitly states **not** an official government agency).
  2. 4-step pipeline explanation: Submit → In-memory PII mask & automated check → 4-tier Verdict → Optional human-moderated reporting.
  3. Visual 4-verdict legend explaining why `"Safe"` is never used.
- **`TRS-002` Privacy Centre (`/privacy`):**
  - Grounded in *Personal Data Protection Act, 2026 (Act No. 63 of 2026)* & `docs/08-security-and-privacy/`:
    - What is processed (`no-store` ephemeral analysis; zero raw check text stored in `analysis_records`).
    - Retention schedules, moderation consent, and how to request correction/removal.
- **`TRS-003` FAQ (`/about#faq`):**
  - Accordion covering all 8 required questions (what SAJAG checks, 4 verdicts meaning, `No red flags ≠ Safe`, OTP warning, message handling, money recovery reality, post-OTP-exposure emergency steps, reporting wrong verdicts).
- **`TRS-004` Contact & Support:**
  - Lists **only** verified official BD emergency channels (`999`, official MFS shortcodes like `16247`/`16167`, `scamcheck.gov.bd` reference) and SAJAG's designated moderation/appeal channel placeholder—**no invented personal numbers or emails**.
