# Accessibility and Localisation QA

- Automated WCAG 2.2 AA (`axe-core`) passes with `0` violations across Playwright E2E (`smoke.spec.ts` desktop + `360x800` mobile) and Vitest UI specs (`design-system-showcase`, `public-routes`, `message-checker-form`, `url-checker-form`).
- Bangla (`bn` default) and English (`en`) switching verified end-to-end.
- **Remaining:** Manual screen-reader and physical mobile device QA on live staging (`DEC-012` / `EX-03`).
