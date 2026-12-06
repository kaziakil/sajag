# SAJAG (সজাগ) — Testing & Evaluation Report

| Field | Value |
| --- | --- |
| **Document ID** | `PREP-13` |
| **Tests** | `tests/unit/preprocessing.test.ts` |

---

## Observed Evaluation Results (`2026-12-06`)

- **Corpus Coverage (`5/5` tests passed):** Verified Bangla + `\u200B`/`\u00A0` anomaly counting, Banglish/English/Mixed/Uncertain classification, 5-category redaction (`OTP`, `PIN`, `NID`, `phone`, `email`) with zero false redaction of `16247` / `Tk 350`, obfuscated URL + currency + brand extraction, and 2,000-char latency `< 25ms`.
