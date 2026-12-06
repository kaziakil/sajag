# SAJAG (সজাগ) — Performance & Maintainability Foundation

---

## 1. Frontend Performance Practices

- **Server-First Rendering:** Default to React Server Components (`src/app/page.tsx`, `layout.tsx`) to minimise client JavaScript bundles.
- **Optimised Font Loading:** `next/font/google` (`Inter`, `Noto Sans Bengali`, `Geist Mono`) self-hosts fonts at build time with `display: "swap"`, eliminating external font round-trips and layout shifts.
- **Dynamic Imports & Motion Discipline:** Use `MotionConfig reducedMotion="user"` and lazy-load heavy interactive modules only when required.
- **Image Optimisation:** Use `next/image` with explicit dimensions to prevent Cumulative Layout Shift (CLS ≤ 0.1).

---

## 2. Maintainability Practices

- **Modular Monolith Boundaries:** Separate `src/app/` (routing/HTTP), `src/components/` (UI), `src/features/` (domain UI/logic), `src/server/` (services, repositories, security, integrations), and `src/db/` (Drizzle schema & client).
- **Centralised Config & Validation:** Environment variables in `src/config/env.ts`; API envelopes in `src/lib/validation/api.ts`.
- **No Premature Microservices:** Keep core web/API logic in Next.js; isolate only heavy Python ML inference and SSRF-hardened URL fetching externally.

---

## 3. Observability Integration Plan

| Tool | Purpose | Activation Stage |
| :--- | :--- | :--- |
| **Sentry** | Error tracking & performance traces (with PII scrubbing) | Stage 6/7 (requires `SENTRY_DSN`) |
| **Vercel Analytics** | Privacy-friendly traffic insights | Stage 7 |
| **Vercel Speed Insights** | Real-user Core Web Vitals (LCP, INP, CLS) | Stage 7 |
| **PostHog** | Product analytics *(subject to privacy/consent review, DEC-009)* | Stage 6/7 |
