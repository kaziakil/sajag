# SAJAG (সজাগ) — Environment Variables

Defines how configuration and secrets are managed across Development, Preview, and Production.

---

## 1. Security Rules

1. Validate all environment variables at runtime boundaries with Zod (`src/config/env.ts`).
2. Never prefix private secrets with `NEXT_PUBLIC_`.
3. Never commit `.env`, `.env.local`, or `.env.*.local` files (excluded in `.gitignore`).
4. Never paste or log secret values in source code, terminal output, or application logs.
5. Maintain separate credentials for Development, Preview, and Production in Vercel.

---

## 2. Variable Reference (`.env.example`)

| Variable | Scope | Required Now? | Purpose |
| :--- | :--- | :--- | :--- |
| `NODE_ENV` | Server | Yes (auto-set by Next.js/Vercel) | `development`, `test`, or `production` |
| `NEXT_PUBLIC_APP_URL` | Client & Server | Yes (defaults to `http://localhost:3000`) | Canonical public base URL |
| `DATABASE_URL` | Server Only | Stage 4+ (when DB queries run) | Neon PostgreSQL connection string (`?sslmode=require`) |
| `UPSTASH_REDIS_REST_URL` | Server Only | Stage 4+ | Upstash Redis REST endpoint for rate limiting & caching |
| `UPSTASH_REDIS_REST_TOKEN` | Server Only | Stage 4+ | Upstash Redis bearer token |
| `BETTER_AUTH_SECRET` | Server Only | Stage 4+ | Cryptographic secret (≥ 32 chars) for Better Auth |
| `BETTER_AUTH_URL` | Server Only | Stage 4+ | Base URL for auth callbacks |
| `RESEND_API_KEY` | Server Only | Stage 4+ | Resend API key for transactional email |
| `SENTRY_DSN` | Server / Client | Stage 6/7+ | Sentry error monitoring DSN |
| `NEXT_PUBLIC_POSTHOG_KEY` | Client | Stage 6/7+ *(pending privacy review)* | PostHog project key |

---

## 3. Configuring Secrets Safely

- **Local Development:** Copy `.env.example` to `.env.local` and populate non-production credentials from Neon/Upstash dashboards.
- **Vercel Preview & Production:** Add environment variables via **Vercel Project Settings → Environment Variables** scoped separately to `Preview` and `Production` (and never share Production secrets with Preview).
