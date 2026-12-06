# CI/CD and Release Workflow — SAJAG

## 1. Continuous Integration (`.github/workflows/ci.yml`)
Verified active on PRs and `main` pushes:
- `pnpm install --frozen-lockfile`
- `pnpm format:check`
- `pnpm typecheck`
- `pnpm lint`
- `pnpm test` (`35` files, `120` tests)
- `pnpm exec vitest run --config android-app/vitest.config.ts` (`5` tests)
- `pnpm audit --audit-level=high --prod` (`0` vulnerabilities)
- `pnpm build` (`21/21` static pages)

## 2. Controlled Release Workflow (`.github/workflows/release.yml`)
- **Trigger:** `workflow_dispatch` with explicit `target_environment` choice (`staging` | `production`).
- **Environment Gate:** Uses GitHub `environment: ${{ github.event.inputs.target_environment }}` for manual reviewer/owner approval before deployment.
- **Re-verification:** Re-runs `typecheck`, `lint`, `test`, `android-app` tests, `pnpm audit --audit-level=high --prod`, and `pnpm build` before Vercel deploy.
- **Blocker (`DEC-012`):** Final Vercel CLI step awaits `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` secrets.
