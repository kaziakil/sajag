# Testing and QA Report

## Verified Suites
- `tests/unit/awareness.test.ts` (3 tests): Draft isolation from public search & sitemap, glossary/FAQ/quiz coverage, RBAC & reference checks on `publishAwarenessArticle` (`21/21` files, `86/86` Vitest tests total).
- `tests/e2e/smoke.spec.ts`: `/learn`, `/learn/what-to-do`, `/learn/quizzes`, `/learn/glossary`, and `/learn/faq` pass `axe-core` (`10/10` Playwright tests).
