# 23 — Release and Change Management

Scoped change -> PR + CI gates (`ci.yml`: typecheck, lint, web Vitest, Android Vitest, `pnpm audit`, `next build`) -> Staging validation -> Owner approval (`release.yml`) -> Gradual rollout -> Post-deploy verification (`/api/v1/status`).
