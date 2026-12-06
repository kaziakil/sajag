# SAJAG (সজাগ) — Design Tokens & Layout Foundations

| Field | Value |
| --- | --- |
| **Document ID** | `BRAND-06` |
| **Status** | Proposed Specification (Pending Owner Approval) |
| **Work Package** | `ST04-PH01-WP03` (Prompt 19) |
| **Implementation Target** | Tailwind CSS v4 `@theme inline` + CSS custom properties (deferred to implementation stage) |

---

## 1. Spacing Scale (4-Point Grid)

| Token | Value | Primary Usage |
| --- | :---: | --- |
| `spacing.1` | `4px` (`0.25rem`) | Tight icon-to-text gap, badge padding |
| `spacing.2` | `8px` (`0.5rem`) | Minimum gap between adjacent touch targets |
| `spacing.3` | `12px` (`0.75rem`) | Compact card padding, form label-to-input gap |
| `spacing.4` | `16px` (`1rem`) | Mobile horizontal page padding, default stack gap |
| `spacing.5` | `20px` (`1.25rem`) | Card internal padding (mobile) |
| `spacing.6` | `24px` (`1.5rem`) | Card internal padding (desktop), component group gap |
| `spacing.8` | `32px` (`2rem`) | Major section vertical spacing (mobile) |
| `spacing.12` | `48px` (`3rem`) | Major section vertical spacing (desktop) |

---

## 2. Sizing, Radius, Borders & Elevation

- **Sizing Tokens:**
  - `size.button.lg`: `48px` height (primary check CTA, full-width mobile)
  - `size.button.md`: `44px` height (minimum WCAG touch target)
  - `size.input.md`: `44px` height (URL/text inputs)
  - `size.textarea.min`: `132px` min-height (~4–5 Bangla lines)
  - `size.icon.sm`: `16px`, `size.icon.md`: `20px`, `size.icon.lg`: `24px`
  - `size.reading.max`: `65ch` (`~680px` max reading measure)
  - `size.container.workspace`: `768px` (homepage check & verdict column)
  - `size.container.wide`: `1120px` (`/learn`, `/admin`)
- **Radius Tokens:** `radius.sm` (`6px` badges/tags), `radius.md` (`8px` buttons/inputs), `radius.card` (`12px` cards/verdict box), `radius.xl` (`16px` modals/drawers), `radius.full` (`9999px` pills/toggles).
- **Border Tokens:** `border.width.default` (`1px`), `border.width.accent` (`4px` left/top verdict stripe), `border.focus` (`2px solid #0F766E` with `2px` offset).
- **Elevation Tokens:**
  - `shadow.subtle`: `0 1px 2px rgba(15, 23, 42, 0.05)`
  - `shadow.card`: `0 1px 3px rgba(15, 23, 42, 0.08), 0 1px 2px rgba(15, 23, 42, 0.04)`
  - `shadow.dropdown`: `0 4px 12px rgba(15, 23, 42, 0.10)`
  - `shadow.modal`: `0 12px 32px rgba(15, 23, 42, 0.16)`
- **Motion Tokens:** `motion.fast` (`150ms`), `motion.normal` (`220ms`), `motion.easing` (`cubic-bezier(0.2, 0, 0, 1)`), `prefers-reduced-motion: reduce` sets durations to `0ms`.
