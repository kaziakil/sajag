# 03 — Development Environment Setup

**Work Package:** `ST06-PH14-WP01`

---

## 1. Prerequisites & Version Pinning

- **Node.js:** `v24.x` (pinned via [.nvmrc](../../.nvmrc) = `24`; verified locally on `v24.11.1`).
- **Package Manager:** `pnpm@12.26.0` (pinned via `packageManager` and `devEngines` in [package.json](../../package.json); Corepack-compatible).
- **Docker:** Not required or introduced; local development runs natively via Node.js and `pnpm`.

---

## 2. Standard Commands

| Command | Underlying Script | Purpose |
|---|---|---|
| `pnpm dev` | `next dev --turbopack` | Local development server (`http://localhost:3000`) |
| `pnpm build` | `next build` | Production Next.js build |
| `pnpm start` | `next start` | Serve production build locally |
| `pnpm lint` | `eslint .` | ESLint (`eslint-config-next` + TypeScript rules) |
| `pnpm typecheck` | `tsc --noEmit` | Strict TypeScript verification |
| `pnpm format` | `prettier --write .` | Format source, tests, and config files |
| `pnpm format:check` | `prettier --check .` | Verify Prettier formatting without modifying files |
| `pnpm test` | `vitest run` | Run web unit & integration test suite |
| `pnpm test:watch` | `vitest` | Interactive Vitest watch mode |
| `pnpm test:e2e` | `playwright test` | Run Playwright E2E suite |
| `pnpm exec vitest run --config android-app/vitest.config.ts` | Vitest (`android-app/`) | Run Android companion unit tests |
| `pnpm db:generate` | `drizzle-kit generate` | Generate Drizzle SQL migrations |
| `pnpm db:migrate` | `drizzle-kit migrate` | Apply Drizzle migrations to configured Postgres |
