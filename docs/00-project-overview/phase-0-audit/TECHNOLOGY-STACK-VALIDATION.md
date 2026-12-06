# WP 0.4: Technology Stack & Architecture Validation — SAJAG

| Layer | Proposed Baseline | Actual Repository | Status |
| :--- | :--- | :--- | :---: |
| Frontend | Next.js App Router, React, TS, Tailwind, shadcn/Radix, Lucide | Next.js `16.5.0`, React `19.3.1`, TS strict, Tailwind v4 | **Verified & Aligned** |
| Backend | Next.js Route Handlers, Zod, Service/Repo layers | `src/app/api/{v1,partner/v1}/*`, Zod `4.6.7`, `src/server/` | **Verified & Aligned** |
| Database / Cache | Neon PostgreSQL + Drizzle ORM + Upstash Redis | `@neondatabase/serverless`, `drizzle-orm`, Upstash REST | **Aligned (`DEC-012` pending)** |
| Auth | Better Auth + RBAC + Staff MFA | `better-auth` `1.7.29`, `assertRole()` + `mfaVerified` | **Verified & Aligned** |
| Architecture | Modular Monolith (`sin1`) | Single Next.js monolith (`vercel.json` `sin1`) | **Approved (`ADR-001`)** |
