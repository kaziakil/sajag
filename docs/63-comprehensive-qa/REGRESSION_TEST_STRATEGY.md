# Regression Test Strategy

All detection, verdict, security, privacy, and UI regressions are guarded by:
- `tests/unit/rule-engine.test.ts` (OTP warnings vs. requests, MFS receipts, RBAC rules)
- `tests/unit/verdict-engine.test.ts` (4 verdicts, `cant_tell` failure fallback, contradictions)
- `tests/unit/unified-fusion.test.ts` & `threat-intelligence.test.ts` (expired/revoked exclusion, zero `fetch`)
- `tests/unit/pilot-benchmark.test.ts` & `release-candidate-benchmark.test.ts`
- `tests/e2e/smoke.spec.ts` (Playwright + `axe-core`)
