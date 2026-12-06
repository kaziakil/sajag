# SAJAG (সজাগ) — Colour System & Accessibility Specification

| Field | Value |
| --- | --- |
| **Document ID** | `BRAND-04` |
| **Status** | Proposed Specification (Pending Owner Approval — `DEC-030`, `DEC-032`) |
| **Work Package** | `ST04-PH01-WP03` (Prompt 19) |
| **Accessibility Target** | WCAG 2.2 Level AA (`≥ 4.5:1` text, `≥ 3:1` UI/borders) |

---

## 1. Colour Direction Rationale

SAJAG rejects alarm-red as a primary brand colour. **Deep Civic Navy (`#0F2942`)** anchors trust and calm authority, paired with **Calm Teal (`#0F766E`)** to communicate clarity, verification, and digital alertness. Red and amber are reserved strictly for risk/verdict communication so warnings remain meaningful.

---

## 2. Brand & Neutral Palette (Light Mode — MVP Default)

| Token | Hex | Usage | Contrast Verified |
| --- | --- | --- | --- |
| `color.brand.primary` | `#0F2942` | Primary CTAs, header brand anchor, active focus | `14.83:1` vs `#FFFFFF` |
| `color.brand.primaryHover` | `#163A5C` | Primary CTA hover state | `11.71:1` vs `#FFFFFF` |
| `color.brand.primaryActive` | `#0A1D30` | Primary CTA pressed state | `> 15:1` vs `#FFFFFF` |
| `color.brand.secondary` | `#0F766E` | Secondary accents, active tab/focus accents | `5.47:1` vs `#FFFFFF` |
| `color.brand.accent` | `#0D9488` | Decorative/icon highlights (large/UI only) | `3.74:1` vs `#FFFFFF` (UI/icon use) |
| `color.brand.background` | `#F0F6FA` | Subtle brand callout tint | — |
| `color.brand.foreground` | `#FFFFFF` | Text on primary/secondary buttons | `14.83:1` / `5.47:1` |
| `color.bg.default` | `#F8FAFC` | Page canvas | — |
| `color.surface.default` | `#FFFFFF` | Cards, check workspace, inputs | — |
| `color.surface.elevated` | `#FFFFFF` | Modals, drawers, popovers (+ shadow) | — |
| `color.border.default` | `#CBD5E1` | Card & input borders | — |
| `color.border.muted` | `#E2E8F0` | Dividers, subtle rules | — |
| `color.text.primary` | `#0F172A` | Headings, body copy | `17.06:1` on `#F8FAFC` |
| `color.text.secondary` | `#334155` | Supporting descriptions | `10.35:1` on `#FFFFFF` |
| `color.text.muted` | `#475569` | Captions, metadata, helper text | `7.58:1` on `#FFFFFF` |
| `color.text.disabled` | `#94A3B8` | Disabled controls only | Non-essential disabled state |

---

## 3. Semantic & Verdict Colours

### 3.1 General Semantic Tokens
- **Success:** Text `#166534` on `#F0FDF4`, border `#86EFAC` (used *only* for form submission/copy confirmation—**never** for check verdicts).
- **Warning:** Text `#92400E` on `#FFFBEB`, border `#FCD34D`.
- **Danger:** Text `#991B1B` on `#FEF2F2`, border `#FCA5A5`.
- **Information:** Text `#1E40AF` on `#EFF6FF`, border `#93C5FD`.
- **Neutral:** Text `#334155` on `#F1F5F9`, border `#CBD5E1`.

### 3.2 Four Verdict Treatments (Never Colour-Only)

| Verdict | Text Hex | Surface Hex | Border Hex | Verified Contrast | Non-Colour Cue |
| --- | --- | --- | --- | :---: | --- |
| **Likely scam** | `#991B1B` | `#FEF2F2` | `#DC2626` | `7.60:1` | `ShieldAlert` icon + solid red top/left bar |
| **Suspicious** | `#92400E` | `#FFFBEB` | `#D97706` | `6.84:1` | `AlertTriangle` icon + amber left accent |
| **No red flags found** | `#0F766E` | `#F0FDFA` | `#0F766E` | `5.25:1` | `Info` / `CheckCircle2` neutral-teal (NOT bright green `"Safe"`) + honesty notice |
| **Can't tell** | `#334155` | `#F1F5F9` | `#64748B` | `9.45:1` | `HelpCircle` icon + dashed/slate border |

---

## 4. Dark Mode Scope & Token Readiness (`DEC-032`)

- **Recommendation:** **Defer full dark-mode UI polish to Phase 3 / Post-MVP (`Light Mode Primary`)**, OR support system-level `prefers-color-scheme: dark` only after all verdict contrast pairs pass automated verification.
- **Why:** Maintaining WCAG 2.2 AA contrast across 4 Bangla verdict states in both light and dark modes doubles QA surface during MVP. However, all semantic CSS custom properties are structured for dark-mode readiness:
  - `dark.bg.default`: `#0B1320`, `dark.surface.default`: `#131F33`, `dark.text.primary`: `#F8FAFC` (`17.79:1`), `dark.text.secondary`: `#CBD5E1` (`11.12:1`), `dark.brand.primary`: `#38BDF8` (`8.69:1`), `dark.brand.teal`: `#2DD4BF` (`8.87:1`).
