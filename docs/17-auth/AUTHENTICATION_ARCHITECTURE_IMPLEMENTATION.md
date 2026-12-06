# SAJAG (সজাগ) — Authentication Architecture Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-01` |
| **Work Package** | `ST05-PH03-WP01` (Prompt 26) |
| **Provider** | Better Auth `1.7.29` (`better-auth` + `drizzleAdapter` + `twoFactor` + `nextCookies`) |

---

## Architecture Summary

- **Anonymous-First Public Checking (`DEC-015`, `DEC-021`):** Public consumers check messages/URLs and submit reports without registration or login.
- **Staff-Only Authentication (`/admin/login`):** Moderators, intelligence reviewers, and admins authenticate via Better Auth with server-side session verification (`src/app/admin/page.tsx`) and MFA (`twoFactor` plugin).
- **Zero Custom Crypto:** Password hashing, session signing, and 2FA/TOTP handling are delegated exclusively to Better Auth.
