# 19 — Sprint 3 Handover Checklist

**Work Package:** `ST06-PH16-WP01`

| # | Deliverable / Area | Classification | Evidence |
|---|---|---|---|
| 1 | Public application baseline audit | **Completed and verified** | `01-PUBLIC-APPLICATION-BASELINE-AUDIT.md` |
| 2 | Public shell (`SiteHeader`, `SiteFooter`, mobile drawer) | **Completed and verified** | `src/components/layout/site-header.tsx`, `site-footer.tsx` |
| 3 | Homepage (`/`), `/about`, `/learn/*`, `/report`, `/privacy` | **Completed and verified** | Existing pages + `tests/unit/home.test.tsx`, `awareness.test.ts` |
| 4 | New routes: `/how-it-works`, `/terms`, `/help` | **Completed and verified** | `src/app/{how-it-works,terms,help}/page.tsx` + `public-routes.test.tsx` |
| 5 | Sitemap & SEO metadata update | **Completed and verified** | `src/app/sitemap.ts`, `robots.ts` |
| 6 | Automated tests & `axe-core` accessibility checks | **Completed and verified** | `33/33` files, `116/116` tests pass |
| 7 | Legal counsel review of `/privacy` & `/terms` (`EX-04`) | **Requires owner approval** | Pending Bangladesh legal counsel |
| 8 | Live staging Lighthouse & mobile device QA (`DEC-012`) | **Blocked on `DEC-012`** | Scheduled in Sprint 7 (`EX-01` & `EX-02`) |
