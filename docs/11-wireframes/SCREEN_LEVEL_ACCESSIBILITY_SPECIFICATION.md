# SAJAG (সজাগ) — Screen-Level Accessibility Specification

| Field | Value |
| --- | --- |
| **Document ID** | `WF-17` |
| **Target Standard** | WCAG 2.2 Level AA (`@axe-core/playwright` + manual keyboard/SR checks) |

---

## Screen-Level Accessibility Checklist

1. **Heading Order & Landmarks:** Single `<h1>` per screen, logical `<h2>`/`<h3>` nesting, `<header>`, `<nav>`, `<main id="main-content">`, `<footer>`, and `Skip to main content` link.
2. **Input Labels & Errors:** Every input (`CHK-001`, `CHK-002`, `RPT-001`, `ADM-001`) has an associated `<label>`; validation errors link via `aria-describedby` and `role="alert"`.
3. **Loading & Verdict Announcements:** `LOAD-001` announces `"যাচাই করা হচ্ছে..."` via `aria-live="polite"`; completed `VerdictCard` shifts focus cleanly to its `<h2>` heading (`tabindex="-1"`).
4. **No Colour-Only Verdicts:** All 4 verdicts pair distinct icon + text label + border style + high-contrast text (`5.25:1` to `9.45:1`).
5. **Keyboard & Focus Management:** Full `Tab`/`Shift+Tab` order, `2px #0F766E` visible focus ring, modal/drawer focus trapping, and `Esc` dismissal returning focus to trigger.
6. **Touch, Zoom & Motion:** `≥ 44×44px` touch targets, `200%` text-zoom safe layouts, and `prefers-reduced-motion: reduce` support.
