# RBAC and Authorization Review — SAJAG

## 1. Role Hierarchy & Least-Privilege Matrix
Implemented in `src/server/security/rbac.ts` and enforced via `src/server/security/auth-boundary.ts` (`assertRole`) and `src/server/admin/permissions.ts` (`assertAdminPermission`).

| Role | `public:check` | `reports:review` | `indicators:verify` | `indicators:publish` | `users:manage` | `system:configure` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `public` | Yes | No | No | No | No | No |
| `authenticated_user` | Yes | No | No | No | No | No |
| `moderator` | Yes | Yes | Yes | No | No | No |
| `admin` | Yes | Yes | Yes | Yes | Yes | No |
| `system_operator` | Yes | No | No | No | No | Yes |

## 2. Separation of Duties Highlights
- `moderator` can review reports and verify indicators, **cannot** publish verified indicators (`indicators:publish`) or manage users (`users:manage`).
- `admin` can publish indicators and manage users, **cannot** modify low-level system configuration (`system:configure`).
- `system_operator` is isolated from moderation/review queues (`reports:review: false`), preventing operational staff from altering scam verdicts or report outcomes.

## 3. Verification
- Verified directly in `tests/unit/auth-rbac.test.ts` and `tests/unit/security-hardening.test.ts`.
