# SAJAG — Staging Security Validation

- **Status:** **Local Security Controls & Regression Suite Passed / Live Staging & External Pentest Blocked**
- **Verified Controls:**
  - SSRF: Zero outbound URL fetching during analysis; `isPrivateOrLocalHostname` + `urlInputSchema` block IPv4/IPv6 loopback/private/link-local, cloud metadata (`169.254.169.254`, `metadata.google.internal`), decimal/hex IPs, and embedded `userinfo` (`directive-007-security.test.ts`).
  - API & Auth: `Content-Type: application/json` (`415`), rate limiting (`429`), RBAC + MFA (`assertRole`), Better Auth `rateLimit`, and `Cache-Control: no-store` on `/api/*`, `/dashboard/*`, `/admin/*`.
  - PII Redaction: Bangla + English mobile, NID, OTP, PIN, password, email, and payment card scrubbing (`sensitive-data.ts`, `pii-redactor.ts`).
- **Limitation:** Independent third-party penetration testing (`EX-05`) and live staging security probing await Owner staging provisioning (`DEC-012`).
