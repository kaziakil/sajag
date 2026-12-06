# SAJAG (সজাগ) — Frontend Accessibility Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `FE-12` |
| **Target** | WCAG 2.2 Level AA |

---

## Implemented Controls & Verification

- **Semantic HTML:** `<header>`, `<nav>`, `<main id="main-content">`, `<footer>`, skip link, single `<h1>` per page.
- **Focus & Keyboard:** `2px solid #0F766E` `:focus-visible`, `Esc` + focus restoration in `Dialog`, `role="tablist"`/`role="tab"` in `CheckerWorkspace`, and heading focus on `VerdictCard` arrival.
- **Reduced Motion:** `MotionConfig reducedMotion="user"` + CSS `@media (prefers-reduced-motion: reduce)`.
- **Verified Automatically:** `0` `wcag2a`/`wcag2aa`/`wcag22aa` `axe-core` violations across `/`, `/report`, `/learn`, `/about`, `/privacy`, `/admin`, and `/non-existent-route-check` in Playwright. *(Manual physical screen-reader testing remains pending.)*
