# 16 — Performance and Maintainability Review

**Work Package:** `ST06-PH15-WP01`

---

## 1. Bundle & Rendering Discipline

- **Server Components by Default:** `/dev/design-system` and core layout shells avoid unnecessary client JS.
- **Font Loading:** Google Fonts (`Inter`, `Noto_Sans_Bengali`, `Geist_Mono`) load with `display: "swap"` and subsetting (`bengali` / `latin`).
- **Token Reuse:** All UI primitives consume semantic Tailwind/CSS variables from `src/app/globals.css` rather than duplicating CSS rules.
- **No Unnecessary Dependencies:** Zero new runtime or design-system dependencies were added in Sprint 2.
