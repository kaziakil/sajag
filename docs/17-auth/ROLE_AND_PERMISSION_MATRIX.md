# SAJAG (সজাগ) — Role & Permission Matrix

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-07` |
| **File** | `src/server/security/rbac.ts` |

---

## Canonical RBAC Matrix

| Role | `public:*` | `reports:review` | `indicators:verify` | `indicators:publish` | `audit:read` | `users:manage` | `system:configure` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `public` | Yes | No | No | No | No | No | No |
| `authenticated_user` | Yes | No | No | No | No | No | No |
| `moderator` | Yes | Yes | Yes | No | No | No | No |
| `admin` | Yes | Yes | Yes | Yes | Yes | Yes | No |
| `system_operator` | No | No | No | No | Yes | No | Yes |
