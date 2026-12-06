# SAJAG (সজাগ) — Secure SDLC & CI/CD Security

**Date:** 2026-12-06

---

- **Source Control & CI:** Protected `main` branch, PR review required, `pnpm install --frozen-lockfile`, TypeScript strict (`tsc --noEmit`), ESLint, Vitest security tests, `pnpm audit`, and GitHub secret scanning.
- **AI Agent Security Rules:**
  - Never give AI agents production credentials or autonomous production deployment authority.
  - All agent-generated auth, RBAC, redaction, and migration code requires human review + automated security tests.
  - Treat third-party packages and build scripts as untrusted (`pnpm-workspace.yaml` `allowBuilds` allowlist).
