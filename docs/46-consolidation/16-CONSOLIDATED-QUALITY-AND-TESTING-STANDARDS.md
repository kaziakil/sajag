# 16 — Consolidated Quality and Testing Standards

- **Automated Gates (`ci.yml`):** `pnpm typecheck`, `pnpm lint`, `pnpm test` (`31` files / `111` tests), `android-app` Vitest (`1` file / `5` tests), `pnpm audit --audit-level=high --prod` (`0` CVEs), `pnpm build`, and Playwright E2E + `axe-core` (`12` tests).
- **Defect Policy:** Zero `P0` or `P1` defects permitted at release gates without explicit owner-approved mitigation.
