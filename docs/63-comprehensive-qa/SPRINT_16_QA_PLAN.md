# Sprint 16 QA Plan (Prompt 72)

**Work Package:** `ST06-PH29-WP01`  
**Baseline:** `v1.0.0-rc.1` (`6fe085a`)

Sprint 16 evaluates SAJAG across five quality dimensions:
1. Functional correctness (35 web unit/integration files, Android suite, 12 Playwright E2E scenarios).
2. Scam-detection reliability & conservative 4-verdict policy (`pilot-benchmark.test.ts`, `release-candidate-benchmark.test.ts`).
3. Security & privacy (`security-hardening.test.ts`, SSRF guard, RBAC, IDOR, PII redaction, CSP/headers).
4. Reliability, failure injection & build readiness (`health/ready`, fail-safe `cant_tell`, `next build`).
5. UX, WCAG 2.2 AA accessibility (`axe-core`), and Bangla/English localisation.
