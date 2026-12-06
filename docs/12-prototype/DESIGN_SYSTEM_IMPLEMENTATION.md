# SAJAG (সজাগ) — Design System Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-02` |
| **Source Spec** | `docs/10-brand/` (`BRAND-04`–`BRAND-08`) |

---

## Implemented Tokens & Components

- **CSS Custom Properties (`src/app/globals.css`):** Deep Civic Navy (`--primary: #0F2942`), Calm Teal (`--secondary: #0F766E`), `#F8FAFC` background, `#FFFFFF` surface, `#0F172A` primary text, 4 verdict semantic colour sets, `16px` root font size, `1.65` line height, `2px solid #0F766E` `:focus-visible`, and `prefers-reduced-motion` support.
- **Typography (`src/app/layout.tsx`):** `Noto Sans Bengali` (`400/500/600/700`), `Inter`, and `Geist Mono` via `next/font/google`.
- **UI Primitives (`src/components/ui/`):** `Button` (with `default`, `secondary`, `destructive`, `outline`, `ghost`, `44px+` targets), `Card`, `Badge` (including `scam`, `suspicious`, `clear`, `unknown`), `Alert`, and `Dialog` (Esc/backdrop dismissal + focus restoration).
- **SAJAG Components:** `SajagLogoMark` (*Watchful Lens* SVG), `SiteHeader`, `SiteFooter`, `CheckerWorkspace`, and `VerdictCard`.
