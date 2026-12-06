# SAJAG (সজাগ) — Backend Testing Strategy

| Field | Value |
| --- | --- |
| **Document ID** | `BE-14` |
| **Tests** | `tests/unit/backend-foundation.test.ts`, `tests/unit/env.test.ts`, `tests/e2e/smoke.spec.ts` |

---

## Observed Test Results (`2026-12-06`)

- **`pnpm test` (`vitest run`):** `6` test files, `18/18` tests passed in `3.26s`, including `backend-foundation.test.ts` (`redactLogMetadata`, `toSafeErrorResponse`, `assertRole` RBAC/MFA, `checkRateLimit` unconfigured bypass).
- **`pnpm exec playwright test --reporter=list`:** `8/8` tests passed in `12.0s`, verifying `GET /api/v1/health` (`200`) and `GET /api/v1/health/ready` (`503` when `DATABASE_URL` unconfigured).
- **Pending:** Live Neon PostgreSQL repository integration tests once `DATABASE_URL` is provisioned (`DEC-012`).
