# Admin Architecture — SAJAG

## Overview
SAJAG's administrative workspace (`/admin/*`, `src/server/admin/`, `src/app/api/v1/admin/*`) reuses Better Auth (`getAuth`, `isAuthConfigured`) and RBAC (`assertRole`, `assertAdminPermission`) to enforce server-side authentication and granular authorisation across every admin page and API route.
