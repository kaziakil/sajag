# Partner API Security Test Report — SAJAG

Executed via `pnpm exec vitest run tests/unit/ecosystem-partner.test.ts` (`2/2` passing):
- **Credential Hashing:** SHA-256 (`createHash("sha256")`); raw tokens never stored.
- **Credential Lifecycle:** Revocation (`401`), rotation (`oldToken` -> `401`, `rotatedToken` -> `200`).
- **Scope Enforcement:** Missing `intel:contribute` returns `403`.
- **Cross-Partner IDOR:** Partner B requesting Partner A's `analysisId` or contributions receives `404`/`403`.
- **Quota & Abuse:** Exceeding `dailyQuota` returns `429 RATE_LIMITED`.
- **PII Redaction:** Candidate contributions scrub OTP/PIN/NID tokens (`redactedCount >= 1`).
