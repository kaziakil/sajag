# SAJAG (সজাগ) — Interactive Prototype Blueprint

| Field | Value |
| --- | --- |
| **Document ID** | `WF-19` |
| **Work Package** | `ST04-PH01-WP04` (Prompt 20) |

---

## 1. Prototype Scope & Disclaimer

- **Purpose:** Validate the 8 core user journeys on `360px` mobile and `1280px` desktop using **synthetic non-PII sample data** before full backend integration.
- **Simulated vs. Live Notice:** Prototype banner/footer clearly states *"Simulated Interactive Prototype — Synthetic Data Only"* so testers never mistake mock verdicts for live threat intelligence.

---

## 2. Eight Required Prototype Journeys

1. `PUB-001` → `CHK-001` (Homepage to Message Checker, including `Paste`/sample chips)
2. `CHK-001` → `LOAD-001` → `RES-001`, `RES-002`, `RES-003`, `RES-004` (all 4 verdicts)
3. `PUB-001` → `CHK-002` (Homepage to URL Checker + invalid/SSRF validation state)
4. `CHK-002` → `RES-001` / `RES-003` (URL Checker to defanged result)
5. `RES-*` → `FDB-001` (Decision-change feedback & incorrect-result correction)
6. `RES-*` → `RPT-001` → `RPT-002` (Pre-filled anonymous scam report & confirmation)
7. `LRN-001` → `LRN-002` (Awareness Centre to Bangla scam article)
8. `ADM-001` → `ADM-003` → `ADM-004` (Admin login to report queue & redacted moderation action)

---

## 3. Validation Criteria

- Instant `বাংলা | EN` toggle preserving unsubmitted draft text.
- `360px` Android viewport with zero horizontal overflow (`axe-core` 0 critical violations).
- Ready for `UX-20` moderated usability testing (`N = 10–12`).
