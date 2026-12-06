# 01 — Repository Baseline Audit (Prompt 57 / Sprint 1 Foundation)

**Work Package:** `ST06-PH14-WP01` (Prompt 57 — Repository Engineering Foundation, Development Environment, CI/CD Pipeline & Project Infrastructure)  
**Audit Date:** 2026-12-07  
**Baseline Commit Prior to Sprint:** `2c02124` on `main` (`v1.0.0-rc.1`)

---

## 1. Purpose of This Audit

Per Prompt 57, the repository was inspected thoroughly **before** making any modifications so that existing working functionality, package manager choices, and configurations were preserved without duplication or regression.

---

## 2. Observed Repository Inventory (Pre-Modification)

| Area | Observed State | Status |
|---|---|---|
| **Package Manager** | `pnpm@12.26.0` (`packageManager` + `devEngines` in `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`) | **Already Configured** |
| **Runtime** | Node.js `v24.11.1` (no `.nvmrc` file in root) | **Gap Identified (`.nvmrc` added)** |
| **Framework** | Next.js `^16.5.0` App Router + React `^19.3.1` (`src/app/`) | **Already Implemented** |
| **TypeScript** | TypeScript `^5.9.3` (`strict: true`, `noUncheckedIndexedAccess: true`, `@/*` -> `./src/*`) | **Already Configured** |
| **Styling & Fonts** | Tailwind CSS `^4.3.5`, `Inter`, `Noto_Sans_Bengali`, `Geist_Mono`, `MotionConfig reducedMotion="user"` | **Already Implemented** |
| **Environment Validation** | `.env.example` + `src/config/env.ts` (Zod `parseClientEnv` / `parseServerEnv`) | **Already Implemented** |
| **API & Health** | `/api/v1/*` routes including `/api/v1/health` and `/api/v1/health/ready` | **Already Implemented** |
| **Database** | Drizzle ORM `^0.45.4` + `@neondatabase/serverless` + `drizzle.config.ts` + `src/db/` | **Ready (`DEC-012` env pending)** |
| **Testing** | Vitest `^4.1.0`, React Testing Library, `axe-core`, Playwright `^1.65.2`, `android-app` Vitest | **Already Implemented** |
| **Formatting** | ESLint `^9.39.0` present; Prettier & `format` / `format:check` scripts missing | **Gap Identified (`prettier` + scripts added)** |
| **CI/CD** | `.github/workflows/ci.yml` & `release.yml` (missing `format:check` step in `ci.yml`) | **Updated (`format:check` added)** |
| **Vercel Deployment** | `vercel.json` (`sin1`, `pnpm install --frozen-lockfile`, `pnpm build`, `maxDuration: 15`) | **Already Configured** |
| **Security Headers** | `next.config.ts` (`poweredByHeader: false`, CSP, HSTS, `X-Frame-Options: DENY`, `no-store` on sensitive routes) | **Already Configured** |

---

## 3. Inconsistencies & Gaps Recorded

1. **Missing `.nvmrc`:** CI pinned Node `24` while local root lacked `.nvmrc`. Resolved by adding `.nvmrc` (`24`).
2. **Missing Prettier Formatter:** `package.json` lacked `format` and `format:check` scripts and `.github/workflows/ci.yml` lacked formatting verification. Resolved by adding `prettier` (`devDependencies`), `.prettierignore`, `format` / `format:check` scripts, and `pnpm format:check` in CI.
3. **Database / Cloud Env (`DEC-012`):** `.env.local` and live Neon/Upstash/Better Auth secrets remain unprovisioned locally; readiness endpoint `/api/v1/health/ready` accurately returns `503 SERVICE_UNAVAILABLE` when `DATABASE_URL` is unset.
