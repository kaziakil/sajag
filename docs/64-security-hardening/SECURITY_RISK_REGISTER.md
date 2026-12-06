# Security Risk Register — SAJAG (`v1.0.0-rc.1`)

| Risk ID | Description | Likelihood | Impact | Existing Mitigation | Residual Risk | Owner / Blocker |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **SR-01** | Distributed brute-force / API flooding across serverless instances | Medium | Medium | `src/server/rate-limit/limiter.ts` + Vercel `maxDuration: 15` | Medium (in-memory fallback per instance) | Shared Redis (`DEC-012`) |
| **SR-02** | Staff account compromise without MFA | Low | Critical | `assertRole()` rejects `moderator`/`admin` when `!mfaVerified` | Low | Operations / Better Auth config |
| **SR-03** | User accidentally submits live bKash PIN, OTP, or NID | High | High | Client warning (`hasLikelySensitiveSecret`) + server redaction (`redactSensitiveTokens`) | Low-Medium | Ongoing UX & regex tuning |
| **SR-04** | SSRF or malicious active fetch against internal network via URL check | Low | High | Static/heuristic/reputation URL analysis; no arbitrary server-side page fetch | Low | Architecture invariant |
| **SR-05** | Cross-tenant data exposure on `/dashboard` export/delete | Low | High | Server-side session scoping in `src/server/dashboard/service.ts` | Low | Verified in `user-dashboard.test.ts` |
| **SR-06** | Unverified staging/production DB TLS or backup encryption | Unknown | High | Zod server env validation; cannot verify live DB without `DEC-012` | Open (Blocked) | `DEC-012` provisioning |
| **SR-07** | Unverified independent penetration test findings | Unknown | Medium-High | Internal QA + `security-hardening.test.ts` + `pnpm audit` | Open (Blocked) | External Pentest (`EX-05`) |
