# SAJAG — UX Strategy & Design Decision Brief

| Field | Value |
| --- | --- |
| **Document ID** | `UX-22` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Decision Reference** | `DEC-026` |

---

## 1. Executive Summary

SAJAG's UX strategy is built around one decisive constraint: **ordinary Bangladeshis need a calm, zero-friction, Bangla-first way to pause and verify suspicious messages or links before sending money or sharing an OTP/PIN.**

Every design choice in `docs/09-ux/` prioritises speed to clarity on a `360px` Android smartphone over marketing polish or feature density.

---

## 2. Key UX Decisions Locked in Prompt 18 (`DEC-026`)

1. **Instant Check Workspace Homepage (`/`):** The check box sits above the fold with zero login wall, zero onboarding carousel, and one-tap Paste/Clear utilities.
2. **Strict 4-Verdict Visual & Copy System:** `Likely scam`, `Suspicious`, `No red flags found`, and `Can't tell`—paired with icon + colour + Bangla/English label + plain-language reasons + numbered next steps. `"Safe"` and raw percentages are banned.
3. **Bangla-First (`bn` Default) with Bilingual Parity:** Natural everyday Bangladeshi Bangla with instant `বাংলা | EN` toggle that preserves unsubmitted drafts, while accepting Bangla, Banglish, English, and mixed-script inputs.
4. **Defanged URLs & Pre-Submit Privacy Guardrail:** Checked URLs are never rendered as clickable hyperlinks; client-side warnings remind users not to paste personal PINs, OTPs, or NIDs.
5. **Dignified Reporting & Victim Emergency Aid:** Anonymous `/report` flow never collects reporter PII and surfaces immediate damage-control steps if money or codes were already shared.
6. **WCAG 2.2 AA & Low-Bandwidth Discipline:** `Noto Sans Bengali` ≥ `16px` (`1.65` line height), `44×44px` tap targets, and `≤ 2.5s` LCP budget.

---

## 3. Readiness & Next Stage

- **UX Specification Completeness:** All 22 UX specifications (`UX-01` through `UX-22`) are complete and aligned with PRD (`docs/03-product-requirements/`), System Architecture (`docs/04-architecture/`), AI/ML (`docs/05-ai-ml/`), Brand/Design (`docs/05-brand-and-design/`), and Security/Privacy (`docs/08-security-and-privacy/`).
- **Recommended Next Step:** Proceed to **Stage 4 Implementation** (building the visual design tokens, bilingual shell, and `SCR-01` check workspace) followed by moderated usability testing (`UX-20`) prior to public launch.
