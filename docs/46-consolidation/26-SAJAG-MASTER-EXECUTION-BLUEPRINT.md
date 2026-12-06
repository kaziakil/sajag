# 26 — SAJAG Master Execution Blueprint (Single Source of Truth)

> **For any future Antigravity session or team member:** Read this file and `docs/01-governance/{PROJECT_STATUS,WORK_PACKAGE_REGISTER,DECISION_LOG,PROJECT_CONTEXT_HANDOVER}.md` before acting.

## 1. Identity, Promise & Verdicts
- **Name:** SAJAG (সজাগ) — Bangladesh-focused, Bangla-first scam detection, verification, awareness, and threat-intelligence platform.
- **Core Promise:** *"Before you send money or share a code, check it here."*
- **Verdicts (Immutable 4-State Model):** `Likely scam`, `Suspicious`, `No red flags found` (never `"Safe"`), `Can't tell`.

## 2. Implemented Architecture (`v1.0.0-rc.1`)
- **Web & API (`src/`):** Next.js `16.5.0` (App Router, Turbopack), TypeScript `5.9.3`, Tailwind `4.3.5`, Drizzle ORM, Better Auth, Zod.
  - Public routes: `/`, `/check/message`, `/check/url`, `/results/[id]`, `/report`, `/intelligence*`, `/learn*`, `/about`, `/privacy`, `/robots.txt`, `/sitemap.xml`.
  - Protected routes: `/dashboard/*` (`ownerUserId` IDOR-checked), `/admin/*` (RBAC + separation of duties).
  - APIs (`/api/v1/*`): `analyze/{message,url}`, `results/[id]`, `reports*`, `feedback`, `intelligence*`, `awareness`, `dashboard/*`, `admin/*`, `health*`, `status`.
- **Detection Pipeline:** PII redaction -> Rules (`rules-1.0.0`) + Verified Intel (`intel-1.0.0`) + Fail-Safe ML (`DEC-008` disabled until >1k samples) -> Fusion (`fusion-1.0.0`) -> 4-Verdict Engine.
- **Mobile (`android-app/`):** Expo React Native (`bd.org.sajag.app`), `ACTION_SEND`/`ACTION_SEND_MULTIPLE` Share-to-Check (`withSajagShareIntent.js`), `expo-secure-store`, minimal permissions (`INTERNET`, `POST_NOTIFICATIONS`), `public:`-only offline cache.
- **Operations & Impact:** Privacy-safe log redaction (`logger.ts`), SLO telemetry (`telemetry.ts`), impact taxonomy (`impact/metrics.ts`), synthetic partner sandbox (`partner-sandbox.ts`).

## 3. Verified Baseline
- `pnpm typecheck` (`0` errors), `pnpm lint` (`0` errors), `pnpm test` (`31` files / `111` tests), `android-app` Vitest (`5/5` tests), `pnpm build` (passed), Playwright + `axe-core` (`12/12` passed), `pnpm audit --prod` (`0` CVEs).

## 4. Immediate Priorities & Owner Decisions
1. Provision `DEC-012` (GitHub remote, Vercel, Neon PostgreSQL, Upstash Redis, `BETTER_AUTH_SECRET`).
2. Run Drizzle migrations + staging deployment (`release.yml`).
3. Build EAS Android `.apk` & run physical-device Share-to-Check QA.
4. Complete Bangladesh legal counsel review & external pentest.
5. Approve Phase B Closed Beta (30–50 participants) & `iDEA`/grant applications.
