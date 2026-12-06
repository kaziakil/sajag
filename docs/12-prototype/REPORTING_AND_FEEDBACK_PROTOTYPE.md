# SAJAG (সজাগ) — Reporting & Feedback Prototype

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-07` |
| **Routes / Components** | `/report` (`src/app/report/page.tsx`) + `VerdictCard` feedback (`FDB-001`) |

---

## Implemented Flows

- **Anonymous Scam Report (`/report`):**
  - Selectable 7-category scam chips (`MFS Impersonation` through `Other`) and 5 channel chips (`SMS`, `WhatsApp`, `Facebook/Messenger`, `Phone Call`, `Other`).
  - Suspicious content (`10..2,000` chars), optional URL (pre-filled from Verdict Card via `?url=`), optional incident date.
  - Victim Emergency Box: checking *"I already sent money or shared my PIN/OTP"* immediately reveals official helpline guidance (`16247`/`16167`/`999`).
  - Mandatory moderation consent checkbox (`consentModeration`) + optional research opt-in; confirmation screen discloses non-auto-publication and non-recovery realities; supports `[sim:report_error]` retry testing.
- **Feedback (`FDB-001`):** Local mock state only; never alters public threat intelligence.
