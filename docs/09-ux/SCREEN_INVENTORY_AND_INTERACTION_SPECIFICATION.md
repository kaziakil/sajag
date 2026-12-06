# SAJAG — Screen Inventory & Interaction Specification

| Field | Value |
| --- | --- |
| **Document ID** | `UX-18` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Alignment** | [SCREEN_AND_INTERACTION_SPECIFICATION.md](file:///Users/kazi/Projects/SAJAG/docs/05-brand-and-design/SCREEN_AND_INTERACTION_SPECIFICATION.md) |

---

## 1. Complete Screen Inventory

| Screen ID | Route | Audience | MVP Phase | Primary Purpose |
| --- | --- | --- | --- | --- |
| `SCR-01` | `/` | Public | Phase 1 | Instant Message & URL check workspace + inline Verdict Card |
| `SCR-02` | `/report` | Public | Phase 2 | Anonymous scam reporting + victim emergency guidance |
| `SCR-03` | `/learn` | Public | Phase 2 | Filterable scam awareness guide directory |
| `SCR-04` | `/learn/[slug]` | Public | Phase 2 | Individual scam tactic breakdown & safety rules |
| `SCR-05` | `/about` | Public | Phase 1 | How SAJAG works, 4-verdict explanation, honest limits |
| `SCR-06` | `/privacy` | Public | Phase 1 | Plain-Bangla privacy notice & PDPA 2026 commitments |
| `SCR-07` | `/alerts` | Public | Phase 3 (`Should Have`) | Moderator-verified phishing domains & pattern alerts |
| `SCR-08` | `/admin/login` | Staff | Phase 2 | Authenticated RBAC + MFA staff sign-in |
| `SCR-09` | `/admin/moderation` | Staff | Phase 2 | PII-redacted report review & IOC approval queue |
| `SCR-10` | `/admin/audit` | Staff | Phase 2 | Immutable audit log & verdict feedback metrics |

---

## 2. Core Interaction Contracts

- **Tab Switching (`SCR-01`):** Clicking `মেসেজ চেক করুন` / `লিংক চেক করুন` uses ARIA `role="tablist"` / `role="tab"`, preserves non-conflicting draft text, and updates button label (`যাচাই করুন`).
- **Verdict Card Expansion (`SCR-01`):** Reasons and Next Steps are **always visible by default** (no hidden accordion for critical safety advice). Only optional technical URL redirect details use an expandable `<details>` disclosure.
- **Copy Safety Summary:** Copies formatted non-PII Bangla/English summary with 2-second visual confirmation (`কপি হয়েছে ✓`) and screen-reader announcement.
- **Language Toggle (`Header`):** Instant state swap (`bn` ↔ `en`) persisted in `localStorage` (`sajag_locale`), updating `<html lang="bn|en">`.
