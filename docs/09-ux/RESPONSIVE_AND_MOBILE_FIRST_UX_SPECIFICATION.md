# SAJAG — Responsive & Mobile-First UX Specification

| Field | Value |
| --- | --- |
| **Document ID** | `UX-13` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |

---

## 1. Breakpoint Strategy (Mobile-First)

| Tier | Width Range | Layout Behaviour | Target Devices |
| --- | --- | --- | --- |
| **Mobile (Baseline)** | `360px – 639px` | Single-column (`16px` horizontal padding), full-width buttons, stacked cards. | Budget/mid-range Android (`360×800`) |
| **Small Tablet / Large Phone** | `640px – 767px` | Single-column centred (`max-width: 600px`), 2-column action chips where helpful. | Large phones / small tablets |
| **Tablet** | `768px – 1023px` | Inline top nav links replace drawer, `max-width: 720px` check workspace. | iPads / Android tablets |
| **Desktop** | `≥ 1024px` | Centred `max-width: 800px` check/verdict column; 2–3 col grid for `/learn`; split-pane for `/admin`. | Laptops / Desktops |

---

## 2. Mobile & Low-Bandwidth Performance Budgets

- **Largest Contentful Paint (LCP):** `≤ 2.5s` on simulated 4G / slow-3G mid-tier mobile.
- **Interaction to Next Paint (INP):** `≤ 200ms` (including Bangla/English toggle and tab switch).
- **Cumulative Layout Shift (CLS):** `≤ 0.05` (reserve explicit space for verdict card transitions and font loading via `font-display: swap`).
- **Touch Targets:** Minimum `44×44px` for every interactive button, tab, chip, and toggle with at least `8px` spacing between adjacent targets.
- **Sticky Keyboard Safety:** On mobile, when the virtual keyboard opens inside the check textarea, ensure the **যাচাই করুন (Check Now)** button remains easily reachable without overlapping floating banners.
