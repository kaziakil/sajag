# Authorisation and RBAC Hardening

## 1. Server-Side RBAC (`src/server/admin/permissions.ts`)
- Roles: `public`, `authenticated_user`, `moderator`, `admin`, `system_operator`.
- `assertAdminPermission(session, permission)` enforces least-privilege on every `/api/v1/admin/*` and `/admin/*` Server Component boundary.
- Verified in `tests/unit/auth-rbac.test.ts`, `tests/unit/admin-workspace.test.ts`, and `tests/unit/security-hardening.test.ts` (`moderator` blocked from `users:manage`).

## 2. Object-Level Ownership (`src/server/dashboard/service.ts`)
Every user dashboard read/write/export/delete verifies `record.ownerUserId === session.userId` on the server, throwing `403 AUTHORISATION_ERROR` on cross-user access.
