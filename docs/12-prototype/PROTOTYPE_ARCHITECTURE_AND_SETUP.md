# SAJAG (সজাগ) — Prototype Architecture & Setup

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-01` |
| **Work Package** | `ST04-PH01-WP05` (Prompt 21) |
| **Status** | Interactive UI Prototype (Non-Production, Synthetic Data Only) |

---

## 1. Prototype Architecture

The prototype adapts the existing Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 repository with strict separation between UI components and simulated services:
- **UI & Pages (`src/app/`, `src/components/`):** App Router pages for `/`, `/report`, `/learn`, `/learn/[slug]`, `/about`, `/privacy`, and `/admin`.
- **Localization (`src/lib/localization/`):** Client-side `LocaleProvider` (`bn` default, `en` toggle, `useSyncExternalStore` backed by `localStorage`) updating `<html lang>` without page reloads.
- **Synthetic Data (`src/lib/mock-data/synthetic-samples.ts`):** Fictional Bangla/Banglish/English messages, reserved `example.com`/`.invalid` URLs, awareness guides, and redacted admin reports.
- **Deterministic Mock Services (`src/lib/mock-services/`):** Simulated delay + deterministic verdict/reporting/moderation state—zero live DB, zero live auth, zero external URL fetching, and zero production threat-intel calls.

---

## 2. Running Locally

```bash
pnpm install
pnpm dev          # Starts prototype at http://localhost:3000
pnpm typecheck    # TypeScript strict check
pnpm lint         # ESLint check
pnpm test         # Vitest unit tests
pnpm test:e2e     # Playwright + axe-core WCAG 2.2 AA tests
```
