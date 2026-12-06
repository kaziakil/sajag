# 06 — Responsive Layout System

**Work Package:** `ST06-PH15-WP01`

---

## 1. Mobile-First Layout Primitives

- **Root Shell ([src/app/layout.tsx](../../src/app/layout.tsx)):** `flex min-h-screen flex-col`, `SiteHeader`, `<main id="main-content" className="flex-1">`, `SiteFooter`.
- **Content Containers:** Centered `max-w-5xl` / `max-w-6xl` containers with `px-4 sm:px-6` horizontal gutters.
- **Responsive Grids:** Single-column mobile stacks expanding via `sm:grid-cols-2`, `md:grid-cols-2`, `sm:grid-cols-4`.
- **Touch Targets:** Default `Button` height `h-11` (`44px`) and `lg` `h-12` (`48px`) meet mobile tap-target guidelines.
