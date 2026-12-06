# 15 — Responsive and Accessibility QA

**Work Package:** `ST06-PH16-WP01`

- **Responsive Design:** Mobile-first single-column grids expanding at `sm:` (`640px`) and `lg:` (`1024px`), sticky mobile header with accessible drawer (`Escape` key + focus restoration), and `h-11` (`44px`) minimum touch targets.
- **Accessibility:** Target WCAG 2.2 AA; `tests/unit/public-routes.test.tsx` and `tests/unit/design-system-showcase.test.tsx` run `axe-core` with `0` critical/serious violations; Playwright `tests/e2e/smoke.spec.ts` verifies browser rendering.
