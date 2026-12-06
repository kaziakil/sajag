# SAJAG (সজাগ) — Frontend Engineering Foundation

| Field | Value |
| --- | --- |
| **Document ID** | `FE-01` |
| **Work Package** | `ST04-PH02-WP01` (Prompt 22) |
| **Status** | Implemented Foundation (Awaiting Gate G2/G3 Review) |

---

## 1. Purpose & Scope

This document establishes SAJAG's production-oriented frontend engineering foundation. It transitions the validated UI prototype (`docs/12-prototype/`) into a structured Next.js 16 App Router codebase without prematurely implementing live scam detection, production reporting persistence, or Better Auth MFA/RBAC backends.

## 2. Prototype-to-Production Reuse Assessment

| Prototype Asset | Disposition | Rationale |
| :--- | :--- | :--- |
| `src/app/globals.css`, `layout.tsx`, `SajagLogoMark` | **Reused** | Implements WCAG-verified Navy/Teal tokens, `Noto Sans Bengali` + `Inter` + `Geist Mono`, and `MotionConfig`. |
| `SiteHeader`, `SiteFooter`, `Dialog`, `Button`, `Card`, `Badge`, `Alert` | **Reused & Extended** | Added `Input`, `Textarea`, `Label`, `Skeleton`, `EmptyState`, `ErrorState`, and `AdminShell`. |
| `LocaleProvider` (`bn` default + `en` toggle) | **Reused** | Uses `useSyncExternalStore` + `localStorage` without PII. |
| `CheckerWorkspace`, `VerdictCard`, `/report`, `/admin` | **Isolated as Prototype UI** | Kept decoupled behind `src/lib/mock-services/` so Stage 5 can swap to `src/lib/api/client.ts` (`apiRequest`). |
