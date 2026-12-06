# SAJAG (সজাগ) — Reusable Component Library

| Field | Value |
| --- | --- |
| **Document ID** | `FE-05` |
| **Location** | `src/components/ui/`, `src/components/layout/`, `src/components/results/` |

---

## Component Inventory

- **Foundational Primitives (`src/components/ui/`):** `Button` (`default`, `secondary`, `destructive`, `outline`, `ghost`; `sm`, `default`, `lg`), `Input`, `Textarea`, `Label`, `Card`/`CardHeader`/`CardContent`, `Badge` (`default`, `primary`, `secondary`, `scam`, `suspicious`, `clear`, `unknown`), `Alert` (`info`, `warning`, `danger`, `success`, `neutral`), `Dialog` (`Esc` + backdrop + focus restoration), `Skeleton`, `EmptyState`, `ErrorState`.
- **Domain & Layout Components:** `SajagLogoMark`, `SiteHeader` (skip link, desktop nav, mobile drawer, `বাংলা | EN` toggle), `SiteFooter`, `AdminShell`, `CheckerWorkspace`, and `VerdictCard`.
- **Testing:** Covered by `tests/unit/button.test.tsx`, `tests/unit/ui-components.test.tsx`, `tests/unit/home.test.tsx`, and Playwright `axe-core`.
