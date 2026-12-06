# SAJAG (সজাগ) — Frontend Testing Strategy

| Field | Value |
| --- | --- |
| **Document ID** | `FE-15` |

---

## Testing Pyramid & Observed Verification

1. **Unit & Validation Tests (`Vitest`):** `tests/unit/env.test.ts`, `tests/unit/validation.test.ts` (Zod schemas, SSRF IP blocking, URL defanging).
2. **Component Tests (`Vitest` + `React Testing Library`):** `tests/unit/button.test.tsx`, `tests/unit/ui-components.test.tsx`, `tests/unit/home.test.tsx` (`5` files, `15/15` tests passed in `2.01s`).
3. **E2E & Accessibility (`Playwright` + `axe-core`):** `tests/e2e/smoke.spec.ts` (`8/8` tests passed in `11.4s` across `chromium` and `mobile-chrome` `360×800`, covering homepage check flows, `bn`↔`en` draft preservation, `/report`, `/learn`, `/about`, `/privacy`, `/admin`, `/api/v1/health`, and `404` `not-found` with `0` WCAG 2.2 AA violations).
