# Authentication Security

## 1. Web & API Authentication
- Uses Better Auth (`getAuth`, `isAuthConfigured`) via `/api/auth/[...all]` with secure cookie handling and session resolution in `src/server/security/auth-boundary.ts`.
- Privileged admin operations check `mfaVerified` and `SajagRole` on the server.
- Anonymous checking, URL scanning, and reporting remain functional without authentication.

## 2. Provider Limitations & Pending Provisioning
Live `BETTER_AUTH_SECRET` and PostgreSQL session persistence depend on `DEC-012` environment provisioning. When unconfigured, protected `/admin` and `/dashboard` routes fail closed (redirecting to `/admin/login` or returning `401`).
