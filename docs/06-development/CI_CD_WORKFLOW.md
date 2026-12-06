# SAJAG (সজাগ) — CI/CD Workflow

Documents the GitHub Actions continuous integration pipeline defined in `.github/workflows/ci.yml`.

---

## 1. Trigger & Concurrency

- **Triggers:** Push to `main` and Pull Requests targeting `main`.
- **Concurrency:** Cancels superseded runs on the same branch/PR (`cancel-in-progress: true`).

---

## 2. Automated Quality Checks

Using `pnpm` (matching `pnpm-lock.yaml`):
1. `pnpm install --frozen-lockfile` — reproducible dependency installation
2. `pnpm typecheck` (`tsc --noEmit`) — strict TypeScript verification
3. `pnpm lint` (`eslint`) — Next.js Core Web Vitals & TypeScript lint rules
4. `pnpm test` (`vitest run`) — unit and component test suite
5. `pnpm build` (`next build`) — production build verification

---

## 3. Future Additions (Stage 4–6)

- **Playwright E2E & `axe-core` Accessibility:** Run against Vercel Preview URLs or CI build server once core interactive flows exist.
- **Lighthouse CI:** Enforce LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1, Performance ≥ 90, Accessibility ≥ 95 before Gate `G4`.
