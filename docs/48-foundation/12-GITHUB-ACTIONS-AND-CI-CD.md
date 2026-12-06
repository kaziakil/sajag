# 12 — GitHub Actions and CI/CD

**Work Package:** `ST06-PH14-WP01`

---

## 1. Continuous Integration ([.github/workflows/ci.yml](../../.github/workflows/ci.yml))

Runs on every `push` and `pull_request` targeting `main` with concurrency cancellation:
1. Checkout (`actions/checkout@v4`)
2. Setup `pnpm` (`pnpm/action-setup@v4`) & Node.js `24` (`actions/setup-node@v4` with `pnpm` cache)
3. Install dependencies (`pnpm install --frozen-lockfile`)
4. **Format check (`pnpm format:check`)** *(added in Prompt 57)*
5. TypeScript check (`pnpm typecheck`)
6. ESLint (`pnpm lint`)
7. Web unit & integration tests (`pnpm test`)
8. Android unit tests (`pnpm exec vitest run --config android-app/vitest.config.ts`)
9. Production dependency audit (`pnpm audit --audit-level=high --prod`)
10. Production build (`pnpm build`)

---

## 2. Release & Deployment Governance

- [.github/workflows/release.yml](../../.github/workflows/release.yml) handles gated release workflows.
- No secrets are exposed to untrusted PRs; public production deployment remains gated behind `DEC-012` and Gate G4 approval.
