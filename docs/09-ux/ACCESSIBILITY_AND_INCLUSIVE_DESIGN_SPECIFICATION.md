# SAJAG — Accessibility & Inclusive Design Specification

| Field | Value |
| --- | --- |
| **Document ID** | `UX-14` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Standard** | WCAG 2.2 Level AA (`@axe-core/playwright` enforced in CI) |

---

## 1. Visual & Colour Accessibility

- **Text Contrast:** `≥ 4.5:1` for normal text; `≥ 3:1` for large text and UI borders/icons.
- **No Colour-Only Meaning:** Every verdict badge pairs **distinct hue + distinct icon + explicit text label** (`LIKELY_SCAM`, `SUSPICIOUS`, `NO_RED_FLAGS`, `CANT_TELL`) so colour-blind users never rely on red/amber/slate alone.
- **Bangla Legibility:** Minimum `16px` body size, `1.65` line height, generous letter/line spacing for conjuncts; zero justified Bangla text (left-aligned only).

---

## 2. Keyboard & Screen-Reader Accessibility

- **Full Keyboard Navigation:**Logical `Tab` order, visible `2px+` focus ring (`focus-visible`), `Skip to main content` link at top of every page.
- **Semantic Landmarks:** `<header>`, `<nav>`, `<main>`, `<footer>`, single `<h1>` per page, hierarchical `<h2>`/`<h3>`.
- **Dynamic Result Announcements:**
  - Loading state announces politely (`aria-live="polite"`): *"যাচাই করা হচ্ছে..."*
  - Completed Verdict Card moves focus cleanly to the verdict heading (`tabindex="-1"`) or announces via live region without trapping focus.
- **Form Labels & Errors:** Every input has a visible `<label>` (never placeholder-only), and validation messages link via `aria-describedby`.

---

## 3. Cognitive & Literacy Accessibility

- Short sentences (`≤ 15–18` words per bullet where possible).
- One primary decision per screen; progressive disclosure for technical details (e.g., expanded URL redirect hops behind an optional toggle).
- Respect `prefers-reduced-motion: reduce` (disable non-essential transitions).
