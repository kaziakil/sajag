# 16 — Developer Onboarding Guide

**Work Package:** `ST06-PH14-WP01`

---

## 1. Quick Start (5 Minutes)

1. **Use the pinned Node.js & pnpm versions:**
   ```bash
   nvm use        # reads .nvmrc (Node 24)
   corepack enable
   ```
2. **Install dependencies:**
   ```bash
   pnpm install --frozen-lockfile
   ```
3. **Configure local environment:**
   ```bash
   cp .env.example .env.local
   ```
   Fill in `DATABASE_URL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, and `BETTER_AUTH_SECRET` if testing live persistence/auth locally.
4. **Start local dev server:**
   ```bash
   pnpm dev
   ```
   Open `http://localhost:3000`.

---

## 2. Pre-PR Verification Checklist

Run all checks locally before opening a pull request:
```bash
pnpm format:check
pnpm typecheck
pnpm lint
pnpm test
pnpm exec vitest run --config android-app/vitest.config.ts
pnpm build
```
