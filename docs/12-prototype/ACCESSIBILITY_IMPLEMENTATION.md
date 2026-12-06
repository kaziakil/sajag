# SAJAG (সজাগ) — Accessibility Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-12` |
| **Target** | WCAG 2.2 Level AA |

---

## Implemented Accessibility Controls

- **Semantic Structure:** `<header>`, `<nav aria-label="...">`, `<main id="main-content">`, `<footer>`, single `<h1>` per page, and `Skip to main content` link.
- **Keyboard & Focus:** `2px solid #0F766E` `:focus-visible` ring, `Esc` + backdrop dismissal with focus restoration in `Dialog`, and `role="tablist"`/`role="tab"`/`aria-selected` on checker tabs.
- **Live Announcements:** Loading skeleton uses `role="status"` + `aria-live="polite"`; validation errors use `role="alert"` + `aria-describedby` + `aria-invalid`; completed `VerdictCard` moves focus cleanly to its `<h2>` heading (`tabIndex={-1}`).
- **Non-Colour Verdicts & Motion:** Every verdict pairs distinct icon + border + text label; `MotionConfig reducedMotion="user"` and CSS `@media (prefers-reduced-motion: reduce)` disable transitions.
