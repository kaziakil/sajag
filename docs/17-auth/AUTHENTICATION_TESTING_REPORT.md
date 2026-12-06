# SAJAG (সজাগ) — Authentication Testing Report

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-15` |

---

## Observed Test Results (`2026-12-06`)

- **`tests/unit/auth-rbac.test.ts` & `backend-foundation.test.ts`:** Verified 5-role RBAC permission matrix (`hasPermission`), `assertRole` (`401`/`403`/MFA check), `isSafeRelativeRedirect` open-redirect blocking, and unconfigured guard (`isAuthConfigured`).
- **Playwright E2E (`tests/e2e/smoke.spec.ts`):** Verified `/admin` redirects unauthenticated visitors to `/admin/login`, `/admin/login` passes `axe-core` WCAG 2.2 AA (`0` violations), and `/api/auth/get-session` returns `503` cleanly without stack traces when unconfigured.
- **Not Yet Executed:** Live DB sign-in, Resend email verification, and TOTP 2FA enrollment tests await `DATABASE_URL`, `BETTER_AUTH_SECRET`, and `RESEND_API_KEY` (`DEC-012`).
