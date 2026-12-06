# SAJAG (সজাগ) — Awareness Centre Prototype

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-08` |
| **Routes** | `/learn`, `/learn/[slug]`, `/about`, `/privacy` |

---

## Implemented Educational & Trust Pages

- **Awareness Directory (`/learn`):** Search input + category filter chips (`All`, `MFS`, `OTP/PIN`, `Courier`, `Fake Jobs`) + empty-search reset state across 4 bilingual Bangladeshi scam guides (`SYNTHETIC_AWARENESS_GUIDES`).
- **Article Detail (`/learn/[slug]`):** Displays Bangla/English summary, highlighted synthetic example, *How this scam works*, *Warning signs*, *What to do*, and direct CTA back to `/`.
- **Trust, About & Privacy (`/about`, `/privacy`):** Explains SAJAG's independent non-government status, 4-verdict meanings, 4-item FAQ accordion, official BD helplines (`999`, `16247`, `16167`, `scamcheck.gov.bd`), and *PDPA 2026*-aligned prototype privacy notice.
- **Public Threat Intelligence Directory (`INT-001/002`):** Intentionally **omitted** from prototype routes per Prompt 21 Section 13 and `DEC-037` because publication policy is pending owner/legal approval.
