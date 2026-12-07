# SAJAG — Staging Authentication Verification

- **Status:** **Implemented & Locally Tested / Blocked on Staging DB & Secret**
- **Implementation (`src/server/auth/index.ts`):** Better Auth + Drizzle adapter (`pg`), `minPasswordLength: 12`, `twoFactor` MFA, `rateLimit: { enabled: true, window: 60, max: 10 }`, `HttpOnly` + `SameSite=lax` + production `Secure` cookies, and `isSafeRelativeRedirect()`.
- **Local Test Evidence:** `auth-rbac.test.ts`, `directive-005-integration.test.ts`, `directive-007-security.test.ts` verified RBAC/MFA boundaries and open-redirect prevention.
- **Blocker:** `DATABASE_URL`, `BETTER_AUTH_SECRET`, and `BETTER_AUTH_URL` are `UNSET`; live staging registration/login/logout/MFA cannot run until provisioned.
