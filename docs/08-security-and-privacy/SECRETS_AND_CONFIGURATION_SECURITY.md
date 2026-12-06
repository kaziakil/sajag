# SAJAG (সজাগ) — Secrets & Configuration Security

**Date:** 2026-12-06

---

| Secret Category | Variables | Storage & Scope | Rotation & Exposure Rule |
| :--- | :--- | :--- | :--- |
| **Database** | `DATABASE_URL` | `.env.local` (Dev) / Vercel Env (Preview/Prod) | Rotate every 90d or on suspected leak; separate per env |
| **Redis** | `UPSTASH_REDIS_REST_URL`, `_TOKEN` | Vercel Server Env | Rotate on leak; never in `NEXT_PUBLIC_` |
| **Auth** | `BETTER_AUTH_SECRET` (≥32 chars) | Vercel Server Env | Rotating invalidates active admin sessions safely |
| **External APIs** | `RESEND_API_KEY`, `SENTRY_DSN`, ML shared secret | Vercel Server Env | Immediate revocation + audit on exposure |

- **Hard Rules:** Never commit `.env*` to Git, never hardcode secrets, never print secrets in logs/screenshots, and validate all server secrets at startup via `parseServerEnv()`.
