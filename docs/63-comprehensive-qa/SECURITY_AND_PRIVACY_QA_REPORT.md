# Security and Privacy QA Report

Verified in `tests/unit/security-hardening.test.ts`, `auth-rbac.test.ts`, `user-dashboard.test.ts`, `url-check.test.ts`, and `smoke.spec.ts`:
- Unauthenticated `/admin` redirects to login; `/api/internal/ml/classify` and `/api/v1/dashboard/*` enforce `401`.
- Cross-user IDOR blocked; RBAC enforced on rule toggles, policy edits, intelligence transitions, and editorial publishing.
- SSRF guard blocks localhost/private/metadata IPs with zero outbound `fetch` calls.
- OTP/PIN/NID and URL query tokens redacted before persistence/logging.
- **Note:** Automated security checks do **not** substitute for the pending independent external penetration test (`EX-05`).
