# SAJAG (সজাগ) — UX & Interface Requirements

**Date:** 2026-12-06  
*(Defines information hierarchy and interaction states; final visual identity belongs to Stage 4 Brand/UI.)*

---

## 1. Navigation & Core Layout

- **Recommended Simplest MVP Navigation:** `Home / Check` (`/`), `Report` (`/report`), `Learn & Help` (`/learn`), `About & Privacy` (`/about`), plus `Scam Intelligence` (`/intelligence` if approved for Phase 3).
- **Homepage Structure:** Value proposition (*"Before you send money or share a code, check it here"* in Bangla/English), immediate single-card Message / URL checker tabs, quick link to post-scam emergency help, and transparent 4-verdict summary.

## 2. Mandatory UI States & Verdict Rules

- **Every major journey must handle:** Empty state (with safe synthetic example chips), Loading state (`aria-live="polite"`), Success (4 verdicts), Validation error, Rate-limit (`429`), Network/offline error, and Degraded external-feed notice.
- **Never Rely on Colour Alone:** Every verdict badge pairs distinct colour with a semantic icon, bold Bangla/English label, plain-language explanation, limitations box, and action buttons.
- **Language Experience:** Bangla UI default with English toggle; accepting **Banglish input** does not require translating the UI chrome into romanised Banglish.
