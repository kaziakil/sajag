# RBAC and Permission Matrix

## Roles & Granular Permissions (`src/server/admin/permissions.ts`)
- `public` / `authenticated_user`: zero admin permissions (`403`).
- `moderator`: `dashboard:view`, `reports:read`, `reports:moderate`, `reports:assign`, `intelligence:read`, `corrections:review`, `alerts:manage`, `content:manage`.
- `admin` / `system_operator`: all `moderator` permissions PLUS `intelligence:verify`, `intelligence:publish`, `intelligence:revoke`, `users:manage`, `audit:read`, `health:read`.
