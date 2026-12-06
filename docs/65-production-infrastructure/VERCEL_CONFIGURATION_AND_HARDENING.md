# Vercel Configuration and Hardening — SAJAG

## 1. Inspected Configuration (`vercel.json` & `next.config.ts`)
- **Framework:** Next.js (`16.5.0`, Node.js `24` in `.github/workflows/ci.yml` & `release.yml`).
- **Install Command:** `pnpm install --frozen-lockfile` (deterministic lockfile enforcement).
- **Build Command:** `pnpm build` (`next build`).
- **Regions:** `["sin1"]` (Singapore).
- **Function Limits:** `"src/app/api/**/*.ts": { "maxDuration": 15 }`.
- **Security Headers (`next.config.ts`):** `poweredByHeader: false`, `CSP` (`object-src 'none'`, `frame-ancestors 'none'`), `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `Cache-Control: no-store` on `/api/(.*)`, `/dashboard/(.*)`, `/admin/(.*)`.

## 2. Hardening Checklist for `DEC-012` Vercel Setup
- [ ] Link GitHub repo to dedicated Vercel project (`VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`).
- [ ] Enable **Vercel Deployment Protection** (Standard/Password protection) on Preview & Staging URLs.
- [ ] Disable automatic production deploys from unapproved branches; route production releases through `.github/workflows/release.yml` (`environment: production` manual approval).
- [ ] Verify custom domain TLS & HSTS preload readiness once domain (`EX-01`/`DEC-012`) is bound.
