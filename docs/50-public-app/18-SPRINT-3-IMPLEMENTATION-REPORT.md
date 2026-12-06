# 18 — Sprint 3 Implementation Report (Public Application)

**Work Package:** `ST06-PH16-WP01`  
**Baseline:** `v1.0.0-rc.1`

---

## 1. Initial State & Work Completed

Inspection confirmed that SAJAG already had a working public shell (`SiteHeader`, `SiteFooter`), homepage (`/`), checkers (`/check/message`, `/check/url`), awareness centre (`/learn/*`), `/report`, `/about`, `/privacy`, `sitemap.ts`, `robots.ts`, and Bangla/English localisation.

Sprint 3 added the missing top-level informational routes and tests:
- Created `/how-it-works` ([src/app/how-it-works/page.tsx](../../src/app/how-it-works/page.tsx)).
- Created `/terms` ([src/app/terms/page.tsx](../../src/app/terms/page.tsx)).
- Created `/help` ([src/app/help/page.tsx](../../src/app/help/page.tsx)).
- Updated [src/app/sitemap.ts](../../src/app/sitemap.ts) to include `/how-it-works`, `/terms`, and `/help`.
- Added [tests/unit/public-routes.test.tsx](../../tests/unit/public-routes.test.tsx) (`3` tests including `axe-core` accessibility verification).
- Created all 19 public-application docs in `docs/50-public-app/`.

---

## 2. Verification Results

- `pnpm format:check`: **Passed**
- `pnpm typecheck`: **Passed** (`0` errors)
- `pnpm lint`: **Passed** (`0` errors, `0` warnings)
- `pnpm test`: **Passed** (`33/33` files, `116/116` tests)
- `pnpm build`: **Passed** (Next.js `16.5.0` Turbopack)

---

## 3. Known Limitations & Next Steps

- Legal wording on `/privacy` and `/terms` requires Bangladesh legal counsel review (`EX-04`).
- Live staging Lighthouse audit and manual mobile device QA remain pending `DEC-012` staging deployment (**Sprint 7: `EX-01` & `EX-02`**).
