# SAJAG Quality Assurance Strategy (ST05-PH19-WP01)

## 1. Layered Testing Architecture
1. **Level 1 — Static Analysis:** `pnpm typecheck` (`tsc --noEmit`), `pnpm lint` (`eslint .`), `pnpm build` (`next build`), `pnpm audit --audit-level=high --prod`.
2. **Level 2–5 — Unit, Component, API & Integration:** Vitest (`23` web/integration files, `1` Android workspace file) covering preprocessing, rules, ML registry, fusion, verdicts, reporting, intelligence, RBAC, dashboard IDOR, and Android Share-to-Check.
3. **Level 6 — End-to-End & Accessibility:** Playwright (`tests/e2e/smoke.spec.ts`) with `@axe-core/playwright` across desktop and mobile viewports.
4. **Level 7–8 — Security, Privacy & Performance:** SSRF/XSS/IDOR/PII checks and 50-request concurrency baseline in `tests/unit/system-qa-integration.test.ts`.
5. **Level 9 — User Acceptance & Real-Device QA:** Planned for controlled pilot with Bangla reviewers and physical Android devices.
