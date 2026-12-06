# 02 — Git Workflow and Repository Governance

**Work Package:** `ST06-PH14-WP01`

---

## 1. Branching Model

SAJAG uses a streamlined trunk-based / feature-branch workflow suited to a lean team:
- `main`: Protected integration and release-ready branch (`v1.0.0-rc.1`).
- `feature/<short-slug>`: New capabilities and enhancements.
- `fix/<short-slug>`: Defect fixes.
- `hotfix/<short-slug>`: Urgent production patches.
- `chore/<short-slug>`: Tooling, dependency, CI, and documentation updates.

---

## 2. Commit Conventions

All commits follow Conventional Commits:
- `feat:` — user-facing or API capability
- `fix:` — bug fix
- `docs:` — documentation and governance updates
- `refactor:` — structural code improvement without behavior change
- `test:` — unit, component, integration, or E2E test additions
- `chore:` / `build:` / `ci:` — dependencies, build config, and GitHub Actions

---

## 3. Repository Protection Recommendations

For GitHub repository settings on `main`:
1. Require pull requests before merging to `main` (at least 1 reviewer when team size > 1).
2. Require passing status checks from `.github/workflows/ci.yml` (`Typecheck, Lint, Test & Build`).
3. Disallow force pushes and branch deletions on `main`.
4. Enable GitHub Secret Scanning, Push Protection, and Dependabot vulnerability alerts.
