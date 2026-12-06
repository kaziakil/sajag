# 06 — Environment and Secrets Management

**Work Package:** `ST06-PH14-WP01`

---

## 1. Configuration Files

- **Template:** [.env.example](../../.env.example) documents all categories without real credentials (`Application`, `Database`, `Caching & Rate Limiting`, `Authentication`, `Transactional Email`, `Observability`).
- **Local Overrides:** `.env.local` (gitignored via `.gitignore`) is used for local development secrets.
- **Validation:** [src/config/env.ts](../../src/config/env.ts) exports `parseClientEnv()` (`NEXT_PUBLIC_APP_URL`) and `parseServerEnv()` (`NODE_ENV`, `DATABASE_URL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RESEND_API_KEY`, `SENTRY_DSN`).

---

## 2. Security Rules

1. Never commit `.env`, `.env.local`, database URLs, Redis tokens, auth secrets, or API keys.
2. `parseServerEnv()` explicitly throws if invoked in a browser context (`typeof window !== "undefined"`).
3. Client bundles may only read `NEXT_PUBLIC_*` variables via `parseClientEnv()`.
4. `BETTER_AUTH_SECRET` enforces a minimum length of 32 characters when provided.
