# SAJAG (সজাগ) — Environment & Repository Assessment

**Assessment Date:** 2026-12-06  
**Work Package:** `ST04-PH01-WP01` (Prompt 03 — Work Package 1)

---

## 1. Existing Environment Details

- **Operating System:** macOS (local development machine)
- **Workspace Path:** `/Users/kazi/Projects/SAJAG`
- **Node.js:** `v24.11.1`
- **Package Managers:** `pnpm` `12.11.2`, `npm` `11.6.2`
- **Python:** `3.14.6`
- **Git:** `2.54.0` (global `user.name=kazi`, `user.email=kaziakilahmed@protonmail.com`)
- **GitHub CLI (`gh`):** `2.106.0` (authenticated as `kaziakil` via SSH)
- **Vercel CLI:** Not installed globally (`vercel not found`)

---

## 2. Repository Condition

- Local Git repository is initialized on branch `main` with two governance/foundation commits (`5c8a284` and `2661e94`), working tree clean.
- Existing files to preserve: `README.md`, `.gitignore`, and the complete `docs/` hierarchy created in Prompts 01 and 02.
- No remote GitHub repository is connected (`origin` not configured).

---

## 3. Installed Technologies & Configuration Status (Pre-Prompt 03)

| Component | Status Before Prompt 03 | Action Required in Prompt 03 |
| :--- | :--- | :--- |
| Next.js / React | Not installed (`package.json` absent) | Install stable Next.js App Router + React + React DOM |
| TypeScript | Not configured | Install TypeScript and configure `tsconfig.json` (`strict: true`) |
| Tailwind CSS | Not configured | Install Tailwind CSS v4 (`@tailwindcss/postcss`) and configure tokens |
| shadcn/ui & Radix UI | Not configured | Configure `components.json`, `cn()` utility, and initial primitives |
| Motion & Lucide | Not installed | Install `motion` and `lucide-react` |
| Zod & Backend Layer | Not configured | Install `zod`; establish `src/lib/`, `src/server/` structure |
| Drizzle ORM & Neon | Not installed | Install `drizzle-orm`, `drizzle-kit`, `@neondatabase/serverless` |
| Testing (Vitest, RTL, Playwright, axe-core) | Not installed | Install and configure unit, component, E2E, and a11y test tooling |
| GitHub Actions CI | Not configured | Create `.github/workflows/ci.yml` |
| Vercel Project | Not connected | Document Vercel setup & deploy Preview if authorised/available |

---

## 4. Identified Problems & Missing Prerequisites

1. **No GitHub Remote (`origin`):** Local commits cannot be pushed or trigger GitHub Actions / Vercel Git integration until a remote repository is created and linked.
2. **No Vercel CLI / Project Link:** `vercel` CLI is not installed globally and no Vercel project is linked; Preview/Production deployments require linking to a Vercel account/team.
3. **No Provisioned Cloud Credentials:** `DATABASE_URL` (Neon PostgreSQL), `REDIS_URL` (Upstash), `AUTH_SECRET`, `RESEND_API_KEY`, and `SENTRY_DSN` are not yet provisioned locally.

---

## 5. Recommended Actions

1. Use `pnpm` as the single package manager and lockfile (`pnpm-lock.yaml`) to match the local environment and avoid competing lockfiles.
2. Scaffold the Next.js App Router + TypeScript + Tailwind CSS + shadcn/ui + Drizzle + Testing foundation cleanly without overwriting `README.md`, `.gitignore`, or `docs/`.
3. Verify TypeScript (`tsc --noEmit`), ESLint, Vitest unit/component tests, and `next build` locally.
4. Provide clear, non-blocking instructions for linking GitHub (`kaziakil/SAJAG`) and Vercel once the Project Owner approves remote provisioning.
