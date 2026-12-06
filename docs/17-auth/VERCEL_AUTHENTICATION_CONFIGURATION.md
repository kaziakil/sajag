# SAJAG (সজাগ) — Vercel Authentication Configuration

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-16` |

---

## Environment Separation

- `BETTER_AUTH_SECRET` (`>= 32` chars), `BETTER_AUTH_URL`, `DATABASE_URL`, and `RESEND_API_KEY` must be configured separately for Local, Preview, and Production in Vercel.
- `useSecureCookies` activates automatically when `NODE_ENV === "production"`.
