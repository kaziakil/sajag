# Integration Test and Acceptance Suite — SAJAG

Executed via `pnpm exec vitest run tests/unit/ecosystem-partner.test.ts` (`2/2` passing):
- **Authentication:** Valid token (`200`), missing/invalid/revoked (`401`), rotated old token (`401`) vs. new token (`200`), missing scope (`403`).
- **Isolation:** Cross-partner `results/[id]` (`404`) and cross-partner contribution listing (`403`).
- **Quotas & Idempotency:** `Idempotency-Key` caching and `dailyQuota` enforcement (`429 RATE_LIMITED`).
- **Suspension & Termination:** `suspendSandboxPartner()` -> `403`, `terminateSandboxPartner()` -> `401` and sandbox result cleanup.
- **Blocked (`DEC-012`):** Live Neon DB / Upstash Redis interruption tests in staging.
