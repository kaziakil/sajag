# SAJAG (সজাগ) — Project Context Handover

**Last Updated:** 2026-12-06  
**Purpose:** Durable project memory so any future agent session can resume work accurately without relying on chat history.

---

## 1. Context Management Rules

1. Never assume previous conversation history is available.
2. Always read [PROJECT_STATUS.md](PROJECT_STATUS.md), [WORK_PACKAGE_REGISTER.md](WORK_PACKAGE_REGISTER.md), [DECISION_LOG.md](DECISION_LOG.md), and this file before starting work.
3. Never invent the status of an earlier assignment; verify against the repository and registers.
4. Keep documentation concise, accurate, and cross-referenced via file paths and `STxx-PHxx-WPxx` IDs.

---

## 2. Product & Technical Summary

- **Name:** SAJAG (সজাগ) — *"Before you send money or share a code, check it here."*
- **Verdicts (Strict 4-State Model):** `Likely scam`, `Suspicious`, `No red flags found`, `Can't tell`. **Never** use `"Safe"`.
- **Installed Stack (Prompt 03):**
  - Next.js `16.5.0` (App Router, Turbopack), React `19.3.1`, TypeScript `5.9.3` (strict)
  - Tailwind CSS `4.3.5` (`@tailwindcss/postcss`), shadcn/ui (`components.json`), `@radix-ui/react-slot`, `lucide-react`, `motion`
  - Zod `4.6.7`, `drizzle-orm` `0.45.4`, `@neondatabase/serverless` `1.2.2`, `drizzle-kit` `0.31.11`, `server-only`
  - Vitest `4.1.12`, React Testing Library `16.3.3`, `@playwright/test` `1.65.2`, `axe-core` `4.14.1`
  - Package manager: `pnpm@12.26.0` (`pnpm-workspace.yaml` with `allowBuilds` for `esbuild`, `@tailwindcss/oxide`, `sharp`)

---

## 3. Repository Structure & Implemented Foundation

- `src/app/` — Root layout (`Inter`, `Noto Sans Bengali`, `Geist Mono`, `color-scheme: light dark`, `MotionConfig reducedMotion="user"`), provisional `globals.css`, minimal `page.tsx` shell, `loading.tsx`, `error.tsx`, `not-found.tsx`, `/api/v1/health` route
- `src/components/` — `ui/button.tsx`, `layout/site-header.tsx`, `layout/site-footer.tsx`
- `src/config/env.ts` — Zod client/server env validation
- `src/db/` — `index.ts` (Neon HTTP Drizzle client, `server-only`) & empty `schema/index.ts`
- `src/lib/` — `utils/cn.ts`, `validation/api.ts`, `constants/app.ts`
- `src/server/services/health.ts` — Safe health metadata service
- `tests/` — `setup.ts`, `unit/env.test.ts`, `unit/button.test.tsx`, `unit/home.test.tsx`, `e2e/smoke.spec.ts`
- `.github/workflows/ci.yml` — Typecheck, lint, Vitest, and `next build` CI

---

## 4. Known Gaps & Next Actions

- **External Provisioning Pending (`DEC-012`):** Remote GitHub repo (`kaziakil/SAJAG`), Vercel project link, Neon `DATABASE_URL`, and Upstash Redis credentials are not yet provisioned.
- **Latest Completed Work Package:** `ST05-PH08-WP01` (Prompt 31 — Rule-Based Scam Detection Engine, Risk Signals & Explainable Evidence Generation).
- **Next Recommended Assignment:** Implement **Stage A Verdict Engine, Bilingual Explanation Builder & Persistence** (`ST05-PH09-WP01`) mapping `AggregatedDetectionOutput` from `orchestrateAnalysis()` to SAJAG's 4-tier verdicts (`Likely scam`, `Suspicious`, `No red flags found`, `Can't tell`) on `/api/v1/analyze/*` and persisting to `analysis_records`, while provisioning **Neon PostgreSQL & Upstash Redis (`DEC-012`)**.
