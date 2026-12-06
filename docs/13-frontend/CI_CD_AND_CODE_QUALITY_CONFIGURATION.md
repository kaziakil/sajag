# SAJAG (সজাগ) — CI/CD & Code Quality Configuration

| Field | Value |
| --- | --- |
| **Document ID** | `FE-16` |
| **Workflow** | `.github/workflows/ci.yml` |

---

## Local & CI Quality Gates

- **TypeScript Strict:** `pnpm typecheck` (`tsc --noEmit`) — `0` errors.
- **ESLint:** `pnpm lint` (`eslint .`, includes React 19 hooks rules) — `0` errors.
- **Unit/Component Tests:** `pnpm test` (`vitest run`).
- **Production Build:** `pnpm build` (`next build`).
- **E2E & A11y:** `pnpm test:e2e` (`playwright test`).
- **Branch Discipline:** `main` remains buildable at every commit; PR checks run in GitHub Actions (`ubuntu-latest`, Node `24`, `pnpm install --frozen-lockfile`).
