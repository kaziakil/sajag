# SAJAG (সজাগ) — Responsive Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-11` |

---

## Implemented Responsive Behaviour

- **Mobile-First Baseline (`360×800`):** Single-column layout, `16px` horizontal padding, full-width `48px` primary CTA, `44px+` touch targets for tabs/chips/drawer buttons, and slide-over mobile drawer below `md` (`768px`).
- **Desktop (`≥ 1024px`):** Centred `4xl` (`896px`) homepage workspace, 2-column Evidence + Action split inside `VerdictCard`, 2-column Awareness cards, and 12-column split-pane Admin queue/detail.
- **Overflow Protection:** Long defanged URLs use `break-all`, preventing horizontal scrolling on `360px` viewports (verified by Playwright).
