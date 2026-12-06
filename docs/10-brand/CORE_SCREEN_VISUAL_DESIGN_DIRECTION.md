# SAJAG (সজাগ) — Core Screen Visual Design Direction

| Field | Value |
| --- | --- |
| **Document ID** | `BRAND-10` |
| **Status** | Proposed Specification (Pending Owner Approval) |
| **Work Package** | `ST04-PH01-WP03` (Prompt 19) |
| **Screen Reference** | `SCR-01`–`SCR-10` ([SCREEN_INVENTORY_AND_INTERACTION_SPECIFICATION.md](file:///Users/kazi/Projects/SAJAG/docs/09-ux/SCREEN_INVENTORY_AND_INTERACTION_SPECIFICATION.md)) |

---

## 1. Public Screens Visual Direction

All public screens share the `#F8FAFC` page canvas, `#FFFFFF` elevated cards (`1px solid #E2E8F0`, `radius.card`), `#0F2942` primary CTAs, and `Noto Sans Bengali` + `Inter` hierarchy:

1. **Homepage / Message & URL Checker (`SCR-01`):** Single-column `768px` max-width workspace; compact header; bold `type.display` promise; segmented `Message` / `URL` tabs; spacious `132px+` white textarea with `Paste`/`Clear`; inline privacy micro-notice; full-width `#0F2942` CTA.
2. **Analysis Loading & Result (`SCR-01` inline):** Calm skeleton/progress indicator transitions smoothly into `VerdictCard` directly below input, leading with the 4-tier verdict header, bulleted evidence, and `#F8FAFC` numbered action box.
3. **Report Form & Confirmation (`SCR-02`):** Clean progressive single-column card (`640px` max-width); selectable category/channel chips (`44px` height); amber-tinted Victim Emergency Box revealed dynamically when `already_affected` is toggled; calm confirmation card with non-PII reference ID.
4. **Awareness Centre & Article (`SCR-03`, `SCR-04`):** `1120px` container; horizontal category filter pills; 2–3 column responsive grid of `ScamCategoryCard`s; article detail constrained to `65ch` reading width with highlighted red-flag callout boxes.
5. **Threat-Intelligence Listing & Detail (`SCR-07`, conditional `F-08`):** Clean searchable list using `Verified Indicator` badges and `Geist Mono` defanged domains; zero raw phone numbers.
6. **Privacy Centre & FAQ/Help (`SCR-05`, `SCR-06`):** `65ch` readable prose, accordion FAQs, clear 4-verdict visual legend.

---

## 2. Administrative Screens Visual Direction (`SCR-08`–`SCR-10`)

- **Admin Login (`SCR-08`):** Minimal centred `#FFFFFF` card (`420px`) with `#0F2942` sign-in + MFA step, clearly labelled *"SAJAG Staff Portal"*.
- **Admin Overview, Report Queue & Details (`SCR-09`):** `1280px+` desktop-first layout; left filter rail; high-contrast data table (`overflow-x: auto` fallback) with status badges; slide-over detail drawer displaying PII-redacted text and mandatory reason-code action buttons.
- **Indicator Management & Audit Log (`SCR-10`):** Tabular `Geist Mono` timestamps/IDs, immutable log badges, and aggregated verdict metrics.
