# Security Architecture Review — SAJAG

## 1. Architectural Security Posture
SAJAG is built on Next.js (`16.5.0`, App Router, TypeScript strict mode) with server-only enforcement (`import "server-only"`) across database, authentication, threat-intelligence, and admin modules.

### Implemented and Verified Controls
1. **HTTP Security Headers (`next.config.ts`)**:
   - `poweredByHeader: false`, `reactStrictMode: true`.
   - Global `/(.*)` headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Strict-Transport-Security`, and `Content-Security-Policy` (`object-src 'none'`, `frame-ancestors 'none'`).
   - Sensitive route `Cache-Control: no-store` enforced on `/api/(.*)`, `/dashboard/(.*)`, and `/admin/(.*)`.
2. **Environment Isolation (`src/config/env.ts`)**:
   - Zod-validated `parseClientEnv()` and `parseServerEnv()`.
   - `parseServerEnv()` throws immediately if invoked in a browser context (`typeof window !== "undefined"`), preventing server secret exposure.
3. **Fail-Closed Error Handling (`src/server/errors/app-error.ts`)**:
   - `toSafeErrorResponse()` strips internal stack traces, database hostnames, and credentials from HTTP error payloads (verified by `tests/unit/security-hardening.test.ts`).
4. **Server-Side Detection & Intelligence Isolation**:
   - All detection fusion, rule matching, ML classification (`/api/internal/ml/classify`), and threat-intelligence lookups run strictly server-side behind validated API contracts.

### Blocked by External Dependency or Approval
- **Live Hosting / Edge WAF & TLS Termination (`DEC-012`)**: Vercel region (`sin1` in `vercel.json`) and managed Postgres/Redis TLS verification require `DEC-012` provisioning.
