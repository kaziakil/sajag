# SAJAG (সজাগ) — Git, Version Control & Release Workflow

Defines branching, commit conventions, pull request standards, and release flow for SAJAG.

---

## 1. Branching Strategy

Keep branching simple and predictable:

| Branch Pattern | Purpose |
| :--- | :--- |
| `main` | Production-ready, reviewed code. Protected once remote repository is active. |
| `develop` | Optional integration branch *(only if needed later for parallel multi-feature coordination)*. |
| `feature/<short-description>` | New features or planned work-package implementations. |
| `fix/<short-description>` | Non-urgent bug fixes. |
| `hotfix/<short-description>` | Urgent production fixes branched from `main`. |

---

## 2. Conventional Commit Messages

Use Conventional Commits:

- `feat:` — new feature or capability
- `fix:` — bug fix
- `docs:` — documentation-only changes
- `refactor:` — code restructuring without behaviour change
- `test:` — adding or updating tests
- `chore:` — maintenance, dependencies, config
- `security:` — security hardening or vulnerability fixes
- `perf:` — performance improvements

**Examples:**
- `feat: add suspicious message input`
- `fix: handle malformed URL submissions`
- `docs: update API architecture`
- `test: add verdict engine evaluation cases`

---

## 3. Pull Request Standards

For substantial changes, every PR must include:
1. **Objective:** What problem or requirement it addresses.
2. **Work-Package ID(s):** e.g., `ST05-PH01-WP02`.
3. **Summary of Changes:** Key files/modules added or modified.
4. **Verification & Test Results:** Exact checks run and observed outcomes.
5. **Risks & Rollback Notes:** Potential side effects or migration impacts.
6. **Preview URL:** Vercel Preview deployment link when available.

---

## 4. Deployment & Release Flow

```text
Development (local)
  → GitHub (PR)
  → CI Checks (tsc, lint, Vitest, Playwright, axe-core, Lighthouse CI)
  → Vercel Preview
  → Human Review
  → Production Approval (Gate G5 / Owner Sign-Off)
  → Production Deployment (main)
```

- **Never** merge unreviewed changes directly into production once CI/Preview is active.
- **Never** trigger a public production launch without explicit Project Owner approval.
