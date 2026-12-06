# SAJAG (সজাগ) — Public Application Shell Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `PUB-APP-01` |
| **Work Package** | `ST04-PH03-WP01` (Prompt 23) |

---

## Implemented Public Shell

- **Root Layout (`src/app/layout.tsx`):** Wraps all public routes in `MotionConfig reducedMotion="user"` and `LocaleProvider`, rendering `SiteHeader`, `<main id="main-content" className="flex-1">`, and `SiteFooter`.
- **Fonts & Theme:** `Noto Sans Bengali` + `Inter` + `Geist Mono` via `next/font/google`, light-mode civic palette (`#0F2942` / `#0F766E` / `#F8FAFC`).
- **Skip Navigation:** Hidden skip link (`Skip to main content` / `মূল অংশে যান`) jumps directly to `#main-content`.
