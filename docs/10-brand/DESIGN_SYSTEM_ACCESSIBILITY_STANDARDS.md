# SAJAG (সজাগ) — Design System Accessibility Standards

| Field | Value |
| --- | --- |
| **Document ID** | `BRAND-13` |
| **Status** | Proposed Specification (WCAG 2.2 AA Target — Testing Required Before Claiming Compliance) |
| **Work Package** | `ST04-PH01-WP03` (Prompt 19) |
| **UX Alignment** | [ACCESSIBILITY_AND_INCLUSIVE_DESIGN_SPECIFICATION.md](file:///Users/kazi/Projects/SAJAG/docs/09-ux/ACCESSIBILITY_AND_INCLUSIVE_DESIGN_SPECIFICATION.md) |

---

## 1. Non-Negotiable Design-System Rules

- **Contrast:** `≥ 4.5:1` normal text, `≥ 3:1` UI borders/icons (verified programmatically before merge).
- **Focus Visibility:** `2px solid #0F766E` outline with `2px` offset (`focus-visible`); never `outline: none` without replacement.
- **Touch Targets:** Minimum `44×44px` on all buttons, tabs, chips, and checkboxes.
- **Text Resizing:** Supports `200%` browser zoom without overlapping text or clipped buttons (`rem` units, flexible containers).
- **Verdict Redundancy:** Colour + Icon + Explicit Text Label on every verdict.

---

## 2. Component-Level Accessibility Checklist (Pre-Merge Gate)

| Check | Requirement | Verification Method |
| --- | --- | --- |
| **Semantic Element** | Uses native `<button>`, `<a>`, `<label>`, `<fieldset>` (or Radix primitive) | Code review + DOM inspection |
| **Keyboard Operability** | `Tab`, `Shift+Tab`, `Enter`/`Space`, `Esc` (modals/drawers) work cleanly | Manual keyboard pass |
| **ARIA & Live Regions** | `aria-live="polite"` for loading/verdicts; `aria-describedby` for errors | Screen-reader + RTL test |
| **Contrast & No-Colour-Only** | Verified contrast ratio + non-colour icon/text cue | `@axe-core/playwright` + contrast script |
| **Reduced Motion** | Honours `prefers-reduced-motion: reduce` | Browser media emulation |
