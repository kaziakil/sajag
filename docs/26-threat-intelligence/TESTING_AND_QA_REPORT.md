# Testing and QA Report

## Verified Suites
- `tests/unit/threat-intelligence.test.ts` (4 tests): Domain/URL/phone normalisation, exclusion of candidate/expired/revoked records from public search & detection lookup, RBAC + separation of duties, and `/api/v1/intelligence*` endpoints (`17/17` files, `70/70` Vitest tests total).
- `tests/e2e/smoke.spec.ts`: `/intelligence`, `/intelligence/intel-mfs-otp-001`, and `/intelligence/correction` pass `axe-core` (`0` violations).
