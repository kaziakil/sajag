# SAJAG (সজাগ) — Global Layout & Navigation Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `FE-06` |

---

## Public & Admin Shells

- **Public Shell (`src/app/layout.tsx`):** Wraps pages in `MotionConfig reducedMotion="user"` and `LocaleProvider`, rendering `SiteHeader`, `<main id="main-content">`, and `SiteFooter`.
- **Navigation:** Desktop inline links (`Check`, `Report`, `Scam Guides`, `About`) + mobile slide-over drawer (`< 768px`) + persistent `বাংলা | EN` toggle (`44×44px` touch target).
- **Admin Shell (`src/components/layout/admin-shell.tsx`):** Responsive sidebar + header placeholder ready for Better Auth MFA + RBAC protection in Stage 5.
- **Error & Not-Found Views:** Bilingual `src/app/not-found.tsx` and non-leaking `src/app/error.tsx` with clear home return actions.
