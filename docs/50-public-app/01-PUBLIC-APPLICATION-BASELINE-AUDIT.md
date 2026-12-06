# 01 — Public Application Baseline Audit (Prompt 59 / Sprint 3)

**Work Package:** `ST06-PH16-WP01` (Prompt 59 — Public Application Shell, Homepage, Navigation System & Responsive Website Implementation)  
**Audit Date:** 2026-12-07  
**Baseline Commit Prior to Sprint:** `7ab92e9`

---

## 1. Existing Public Application Inventory

| Surface | Existing Implementation | Status |
|---|---|---|
| **Shell (`SiteHeader` & `SiteFooter`)** | `src/components/layout/site-header.tsx`, `site-footer.tsx` (Bangla/English switcher, skip-to-content, Escape-capable mobile drawer, footer navigation) | **Already Implemented** |
| **Homepage (`/`)** | `src/app/page.tsx` + `src/components/home/homepage-sections.tsx` | **Already Implemented** |
| **Checkers (`/check/message`, `/check/url`)** | `src/app/check/message/page.tsx`, `src/app/check/url/page.tsx` | **Already Implemented** |
| **Awareness (`/learn/*`)** | `src/app/learn/{page,[slug],faq,glossary,quizzes,what-to-do}` | **Already Implemented** |
| **Reporting (`/report`) & Intel (`/intelligence`)** | `src/app/report/page.tsx`, `src/app/intelligence/page.tsx` | **Already Implemented** |
| **About & Privacy (`/about`, `/privacy`)** | `src/app/about/page.tsx`, `src/app/privacy/page.tsx` | **Already Implemented** |
| **SEO (`sitemap.ts`, `robots.ts`, `not-found.tsx`)** | `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/not-found.tsx` | **Already Implemented** |
| **Dedicated `/how-it-works`, `/terms`, `/help` Routes** | Missing top-level routes | **Added in Prompt 59** |
