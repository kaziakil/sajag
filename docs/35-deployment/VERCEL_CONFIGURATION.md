# Vercel Configuration (`vercel.json` & `next.config.ts`)

- **Framework Preset:** `nextjs`
- **Install & Build:** `pnpm install --frozen-lockfile` / `pnpm build`
- **Primary Region:** `sin1` (Singapore) for minimal cross-region latency to Bangladesh.
- **Function Timeout:** `maxDuration: 15` seconds for `src/app/api/**/*.ts`.
- **Security & Caching:** `next.config.ts` enforces `poweredByHeader: false`, strict CSP/HSTS/frame headers, and `Cache-Control: no-store` on `/api/*`, `/dashboard/*`, and `/admin/*`.
