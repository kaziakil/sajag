# Security and Testing Report

- `tests/unit/awareness.test.ts` (`3/3` tests): Verifies published-only visibility, draft exclusion (`internal-unpublished-draft-guide`) from search and `sitemap.ts`, glossary/FAQ/quiz coverage (including legitimate message examples), and RBAC enforcement on `publishAwarenessArticle()`.
- Full suite: `35/35` files, `120/120` tests passed; `pnpm format:check`, `pnpm typecheck`, `pnpm lint`, `pnpm build` all passed.
