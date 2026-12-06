# SAJAG (সজাগ) — RBAC Enforcement Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-08` |
| **Files** | `src/server/security/auth-boundary.ts`, `src/server/security/rbac.ts`, `src/app/admin/page.tsx` |

---

## Server-Side Enforcement

- `assertRole(session, allowedRoles)` rejects missing sessions (`401`), unauthorised roles (`403`), and unverified MFA for staff roles (`403`).
- `hasPermission(role, permission)` enforces granular capability checks.
- `/admin` redirects unauthenticated requests server-side to `/admin/login?next=/admin`.
