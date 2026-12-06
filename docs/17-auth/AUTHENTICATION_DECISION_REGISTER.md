# SAJAG (সজাগ) — Authentication Decision Register

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-18` |

---

## Decisions (`DEC-006` Resolved + `DEC-047`)

| ID | Topic | Decision | Rationale | Status |
| :--- | :--- | :--- | :--- | :--- |
| **`DEC-006`** | Better Auth Compatibility | **Confirmed compatible:** `better-auth@1.7.29` with Next.js `16.5.0` & Drizzle `0.45.4` via `better-auth/adapters/drizzle` + `twoFactor` + `nextCookies`. | Verified install, TypeScript check, Next.js build, and Playwright route behaviour. | **Verified (Awaiting Owner Sign-Off)** |
| **`DEC-047`** | Staff-Only MVP Auth Scope | Keep `/admin/login` staff-only with `minPasswordLength: 12` & MFA; preserve 100% anonymous public checking. | Enforces `DEC-015`/`DEC-021` zero-friction public checking and strong admin security. | **Proposed** |
