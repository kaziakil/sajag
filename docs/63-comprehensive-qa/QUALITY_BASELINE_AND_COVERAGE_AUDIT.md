# Quality Baseline and Coverage Audit (Prompt 72)

| Dimension | Testable & Verified Locally | Blocked / Pending External Dependencies |
|---|---|---|
| **Static & Build Gates** | Prettier (`format:check`), TypeScript (`0` errors), ESLint (`0` errors), Next.js `16.5.0` production build (`21/21` static pages) | — |
| **Web Functional & Integration** | `35/35` Vitest files (`120/120` tests), `12/12` Playwright E2E tests | Live Neon DB & Upstash Redis (`DEC-012`) |
| **Android Companion** | `5/5` Vitest unit/security tests | EAS `.apk` build & physical device QA (`EX-03`) |
| **Detection Benchmarks** | Synthetic corpus (`corpus.ts`, `pilot-benchmark.test.ts`, `release-candidate-benchmark.test.ts`) | Real-world Phase B human pilot corpus (`EX-06`) |
| **Security & Privacy** | `security-hardening.test.ts`, `url-check.test.ts`, `user-dashboard.test.ts`, `pnpm audit` | External independent penetration test (`EX-05`) |
| **Accessibility** | Automated `axe-core` WCAG 2.2 AA in Playwright + Vitest | Manual screen-reader & live staging device QA |
