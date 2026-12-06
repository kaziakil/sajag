# 13 — Accessibility Standards and Validation

**Work Package:** `ST06-PH15-WP01`

---

## 1. WCAG 2.2 AA Foundations

- **Language Attribute:** `<html lang="bn">` in `RootLayout`.
- **Landmark Structure:** `SiteHeader`, `<main id="main-content">`, `SiteFooter`, and semantic `<section aria-labelledby="...">`.
- **Focus & Keyboard:** `:focus-visible` `2px solid var(--secondary)` outline with `2px` offset; `Dialog` supports `Escape` dismissal.
- **Reduced Motion:** `MotionConfig reducedMotion="user"` and CSS `@media (prefers-reduced-motion: reduce)`.
- **Automated Testing:** `axe-core` runs in `tests/unit/design-system-showcase.test.tsx` verifying `0` critical/serious violations on `/dev/design-system`.
