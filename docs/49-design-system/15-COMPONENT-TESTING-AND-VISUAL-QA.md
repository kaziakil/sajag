# 15 — Component Testing and Visual QA

**Work Package:** `ST06-PH15-WP01`

---

## 1. Component & Accessibility Specs

- [tests/unit/ui-components.test.tsx](../../tests/unit/ui-components.test.tsx): Verifies `Badge`, `Alert`, `EmptyState`, `ErrorState`, and `Dialog` (`Escape` key).
- [tests/unit/button.test.tsx](../../tests/unit/button.test.tsx): Verifies `Button` variants and interactions.
- [tests/unit/design-system-showcase.test.tsx](../../tests/unit/design-system-showcase.test.tsx): Verifies `/dev/design-system` rendering, Bangla strings, 4 verdict badges, and `axe-core` (`0` critical/serious violations).

## 2. E2E Viewport Readiness

Playwright (`tests/e2e/smoke.spec.ts`) provides browser-level viewport verification on desktop and mobile.
