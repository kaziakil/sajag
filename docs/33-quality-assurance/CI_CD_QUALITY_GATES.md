# CI/CD Quality Gates (`.github/workflows/ci.yml`)

## 1. Automated Pull-Request & Push Gates
Every push/PR to `main` executes:
1. `pnpm install --frozen-lockfile`
2. `pnpm typecheck` (`tsc --noEmit`)
3. `pnpm lint` (`eslint .`)
4. `pnpm test` (Vitest web, backend, and cross-platform integration suite)
5. `pnpm exec vitest run --config android-app/vitest.config.ts` (Android core & Share-to-Check suite)
6. `pnpm build` (`next build` production validation)

## 2. Deployment Controls
Production deployments require explicit owner approval and provisioned `DEC-012` environment secrets.
