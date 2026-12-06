# Database and Infrastructure Security — SAJAG

## 1. Implemented and Verified Infrastructure Controls
- **Environment Variable Validation (`src/config/env.ts`):** `parseServerEnv()` and `parseClientEnv()` validate required configuration via Zod and throw immediately if `parseServerEnv()` is called on the client (`typeof window !== "undefined"`).
- **Parameterized Queries:** Drizzle ORM (`drizzle.config.ts`, `src/db/`) prevents SQL injection by default through parameterized query builders.
- **Deployment Configuration (`vercel.json`):** Configured for Singapore edge/serverless region (`sin1`), deterministic lockfile install (`pnpm install --frozen-lockfile`), and bounded function execution (`maxDuration: 15`).
- **CI Security Gate (`.github/workflows/ci.yml`):** Enforces `pnpm format:check`, `pnpm typecheck`, `pnpm lint`, `pnpm test`, `android-app` Vitest, `pnpm audit --audit-level=high --prod`, and `pnpm build`.

## 2. Blocked by External Dependency (`DEC-012`)
- Live PostgreSQL TLS/SSL enforcement (`sslmode=require`), automated encrypted backups, Redis distributed rate-limiting store, and Vercel production secret rotation remain **blocked on `DEC-012` staging infrastructure provisioning**.
