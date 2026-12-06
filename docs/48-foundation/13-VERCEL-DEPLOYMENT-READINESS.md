# 13 — Vercel Deployment Readiness

**Work Package:** `ST06-PH14-WP01`

---

## 1. Vercel Configuration ([vercel.json](../../vercel.json))

- **Framework:** `nextjs`
- **Install:** `pnpm install --frozen-lockfile`
- **Build:** `pnpm build`
- **Region:** `sin1` (Singapore — closest region to Bangladesh)
- **API Function Timeout:** `maxDuration: 15` seconds for `src/app/api/**/*.ts`

---

## 2. Environment Status Truthfulness

| Environment | Status | Verification |
|---|---|---|
| **Local Development & Build** | **Verified** | `pnpm build` (`18/18` static pages) & `pnpm test` (`111/111`) passing |
| **Vercel Preview / Staging** | **Pending (`DEC-012`)** | Not yet provisioned or tested live |
| **Production** | **Pending (Gate G4)** | Gated behind staging, pilot, legal, and pentest |
