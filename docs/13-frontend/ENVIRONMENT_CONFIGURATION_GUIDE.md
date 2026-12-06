# SAJAG (সজাগ) — Environment Configuration Guide

| Field | Value |
| --- | --- |
| **Document ID** | `FE-17` |
| **Files** | `.env.example`, `src/config/env.ts` |

---

## Environment Separation

- **Client-Safe (`parseClientEnv`):** `NEXT_PUBLIC_APP_URL` (defaults to `http://localhost:3000`).
- **Server-Only (`parseServerEnv`):** `NODE_ENV`, `DATABASE_URL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RESEND_API_KEY`, `SENTRY_DSN` — guarded by `typeof window !== "undefined"` runtime check.
- **Safety:** Zero production credentials committed; `.env*` ignored in `.gitignore`.
