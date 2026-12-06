# SAJAG (সজাগ) — Authentication & RBAC Integration Readiness

| Field | Value |
| --- | --- |
| **Document ID** | `BE-09` |
| **File** | `src/server/security/auth-boundary.ts` |

---

## RBAC & MFA Readiness

- Defines canonical roles (`public`, `authenticated_user`, `moderator`, `admin`, `system_operator`) and `assertRole(session, allowedRoles)` which throws `401 AUTHENTICATION_ERROR` when unauthenticated and `403 AUTHORISATION_ERROR` when role is unauthorised or staff MFA is unverified.
- Ready for Better Auth integration (`DEC-006`, `DEC-015`) in Stage 5; zero fake login routes implemented.
