# SAJAG (সজাগ) — Session Management & Cookie Security

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-06` |

---

## Cookie & Session Policy

- **Expiration:** 8-hour staff session (`expiresIn: 28800`), 1-hour rolling refresh (`updateAge: 3600`).
- **Cookie Attributes:** `httpOnly: true`, `sameSite: "lax"`, `path: "/"`, `secure: NODE_ENV === "production"`, paired with `nextCookies()` plugin.
- **Server-Only Validation:** `src/app/admin/page.tsx` validates sessions via `getAuth().api.getSession({ headers: await headers() })`.
