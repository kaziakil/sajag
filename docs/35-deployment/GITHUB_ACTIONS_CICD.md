# GitHub Actions CI/CD (`.github/workflows/`)

## 1. Pull Request & Push Gate (`ci.yml`)
Runs on every push/PR to `main`:
- `pnpm install --frozen-lockfile`
- `pnpm typecheck`
- `pnpm lint`
- `pnpm test` (web & cross-platform integration suite)
- `pnpm exec vitest run --config android-app/vitest.config.ts`
- `pnpm audit --audit-level=high --prod`
- `pnpm build`

## 2. Controlled Release Workflow (`release.yml`)
Triggered manually (`workflow_dispatch`) for `staging` or `production`, gated by GitHub Environment protection and owner approval before Vercel CLI deployment.
