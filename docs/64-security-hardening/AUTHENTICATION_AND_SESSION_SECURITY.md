# Authentication and Session Security — SAJAG

## 1. Authentication Architecture
- **Provider:** Better Auth integration (`src/app/api/auth/[...all]/route.ts`, `src/server/auth.ts`).
- **Configuration Safety:** `isAuthConfigured()` cleanly returns `false` when `DATABASE_URL` or `BETTER_AUTH_SECRET` are absent (verified by `tests/unit/auth-rbac.test.ts`), preventing silent insecure fallback secrets.

## 2. Session & Cookie Security Controls
- **No-Store Caching:** `/api/(.*)`, `/dashboard/(.*)`, and `/admin/(.*)` enforce `Cache-Control: no-store` in `next.config.ts`.
- **Staff MFA Enforcement:** `assertRole()` in `src/server/security/auth-boundary.ts` enforces `session.mfaVerified === true` for both `moderator` and `admin` roles; unverified staff sessions receive HTTP `403 AUTHORISATION_ERROR`.
- **Redirect Validation:** `isSafeRelativeRedirect()` blocks protocol-relative (`//evil.example.com`) and external (`https://evil.example.com`) redirects, defaulting safely to `/admin`.

## 3. Verification Status
- **Implemented and verified:** `tests/unit/auth-rbac.test.ts` (`3/3` passing), `tests/unit/security-hardening.test.ts` (`4/4` passing).
- **Blocked by external dependency:** End-to-end Better Auth PostgreSQL session persistence and TOTP/MFA enrollment verification require `DEC-012` live database provisioning.
