# SAJAG (সজাগ) — Quality Assurance Report

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-14` |
| **Test Date** | 2026-12-06 |

---

## Observed Automated QA Results

| Check | Command | Observed Result | Scope & Notes |
| :--- | :--- | :--- | :--- |
| **TypeScript Strict** | `pnpm typecheck` (`tsc --noEmit`) | **Passed** (`0` errors) | Full `src/` and `tests/` |
| **ESLint** | `pnpm lint` (`eslint .`) | **Passed** (`0` errors, `0` warnings) | Enforces React 19 hooks rules |
| **Unit / Component Tests** | `pnpm test` (`vitest run`) | **Passed** (`3` files, `8/8` tests in `2.11s`) | `env.test.ts` (4), `button.test.tsx` (2), `home.test.tsx` (2) |
| **Production Build** | `pnpm build` (`next build`) | **Passed** (`9` routes compiled) | `/`, `/about`, `/admin`, `/api/v1/health`, `/learn`, `/learn/[slug]`, `/privacy`, `/report`, `/_not-found` |
| **Playwright E2E & `axe-core` WCAG 2.2 AA** | `pnpm exec playwright test --reporter=list` | **Passed** (`6/6` tests in `18.3s`) | `chromium` & `mobile-chrome` (`360×800`); `0` `wcag2a`/`wcag2aa`/`wcag22aa` violations on `/`, `/report`, `/learn`, `/about`, `/privacy`, `/admin`; `0` horizontal overflow on `360×800` |

---

## Browser & Device Scope Notes

- **Tested:** Chromium Desktop & Mobile Chrome (`360×800`) via Playwright, plus `jsdom` via Vitest.
- **Not Yet Tested:** Physical Android devices over 3G/4G, Safari (macOS/iOS), Firefox, Lighthouse mobile performance audit, and manual VoiceOver/TalkBack screen-reader sessions.
