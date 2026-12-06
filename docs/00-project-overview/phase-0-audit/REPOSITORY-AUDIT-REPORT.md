# WP 0.1: Repository Audit Report — SAJAG

- **Framework & Runtime:** Next.js `16.5.0` (App Router, Turbopack), React `19.3.1`, TypeScript strict mode, Node `24` (`pnpm@12.26.0`).
- **Frontend & Public/Admin Entry Points:** `src/app/` (`22` static pre-rendered routes + dynamic `/results/[id]`, `/dashboard/*`, `/admin/*`, `/developers`).
- **Backend & Detection Pipeline:** `src/app/api/v1/*`, `src/app/api/partner/v1/*`, `src/app/api/internal/ml/classify`, `src/server/{analysis,preprocessing,detection,url-processing,fusion,verdict,intelligence,reporting,admin,dashboard,ecosystem,security,rate-limit}/`.
- **Database & Auth:** Drizzle ORM (`0.45.4`) + `@neondatabase/serverless` (`src/db/index.ts`), schema under `src/db/schema/`, baseline SQL `0000_stale_jamie_braddock.sql`, Better Auth (`1.7.29`).
- **Prototype vs. Production Separation:** Mock helpers live strictly under `src/lib/mock-data/` & `src/lib/mock-services/`; production routes enforce `import "server-only"`, Zod validation, and `toSafeErrorResponse()`.
- **Git State:** Clean `main` branch at `b9b882e`, zero uncommitted owner work overwritten.
