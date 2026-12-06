# 09 — Authoritative Technical Architecture

- **Frontend & Web Runtime:** Next.js `16.5.0` (App Router, Turbopack), React `19.3.1`, TypeScript `5.9.3` (strict), Tailwind CSS `4.3.5`, shadcn/ui, Radix UI, Lucide React, Motion.
- **Backend & Validation:** Next.js Route Handlers (`/api/v1/*`), TypeScript domain services (`server-only`), Zod `4.6.7`.
- **Database & Cache:** Neon PostgreSQL + Drizzle ORM `0.45.4` + Upstash Redis (schema/clients ready; live provisioning pending `DEC-012`).
- **Auth:** Better Auth (`/api/auth/[...all]`) + server-side RBAC (`auth-boundary.ts`).
- **Mobile:** React Native + Expo (`android-app/`, `bd.org.sajag.app`, `expo-secure-store`, `withSajagShareIntent.js`).
- **ML:** Python TF-IDF baselines (`ml/`), fail-safe registry (`src/server/ml/`).
- **Testing & CI:** Vitest `4.1.12`, React Testing Library, Playwright `1.65.2`, `axe-core` `4.14.1`, GitHub Actions (`ci.yml`, `release.yml`), Vercel (`sin1`).
