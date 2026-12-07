# SAJAG (সজাগ)

**Bangla-first digital scam verification, reporting, and threat-intelligence platform.**

> *"Not sure if it's a scam? Check before you act."*  
> *"প্রতারণা কি না নিশ্চিত নন? পদক্ষেপ নেওয়ার আগে যাচাই করুন।"*

---

## Table of Contents

1. [Overview](#1-overview)
2. [Problem Statement & Motivation](#2-problem-statement--motivation)
3. [Vision & Objectives](#3-vision--objectives)
4. [Core Features Implemented](#4-core-features-implemented)
5. [Supported Languages](#5-supported-languages)
6. [How SAJAG Works](#6-how-sajag-works)
7. [Four-Tier Verdict System](#7-four-tier-verdict-system)
8. [Visual Previews & Screenshots](#8-visual-previews--screenshots)
9. [Technology Stack](#9-technology-stack)
10. [System Architecture](#10-system-architecture)
11. [Project Directory Structure](#11-project-directory-structure)
12. [Prerequisites](#12-prerequisites)
13. [Local Installation & Setup](#13-local-installation--setup)
14. [Environment Configuration](#14-environment-configuration)
15. [PostgreSQL & Database Migrations](#15-postgresql--database-migrations)
16. [Development Commands](#16-development-commands)
17. [Testing & Quality Checks](#17-testing--quality-checks)
18. [Security & Privacy Considerations](#18-security--privacy-considerations)
19. [Current Limitations](#19-current-limitations)
20. [Development Roadmap](#20-development-roadmap)
21. [Contributing](#21-contributing)
22. [Documentation Index](#22-documentation-index)
23. [License & Project Status](#23-license--project-status)

---

## 1. Overview

SAJAG (**সজাগ**) is an independent, public-interest digital safety platform built for Bangladesh. It helps everyday mobile and internet users evaluate suspicious SMS messages, chat texts, and web links (URLs) before sending money, tapping unfamiliar links, or sharing sensitive codes such as PINs, OTPs, or National ID (NID) numbers.

Core checking and scam reporting require **no account and no login**. Authenticated user dashboards, staff moderation portals (with TOTP/backup-code two-factor authentication), an awareness centre, a verified threat-intelligence directory, and an isolated partner sandbox API are also implemented in the codebase.

---

## 2. Problem Statement & Motivation

Digital financial fraud in Bangladesh frequently relies on Mobile Financial Service (MFS) impersonation, fake account-suspension SMS warnings, phishing lookalike domains, fraudulent job or lottery offers, and social engineering over SMS, WhatsApp, and Facebook Messenger—often written in Bangla, Banglish (Romanised Bangla), or mixed English.

Most existing security tools are English-first, opaque ("safe/unsafe" binary labels), or designed for enterprise security teams rather than ordinary citizens making time-pressured decisions.

---

## 3. Vision & Objectives

- **Bangla-first clarity:** Provide clear, non-technical explanations and practical next steps in both Bangla and English.
- **Privacy by design:** Automatically redact detected PINs, OTPs, and NID digits before analysis and never require personal credentials for public checks.
- **Honest uncertainty:** Communicate known warning signs and automated detection limitations transparently instead of making false safety guarantees.
- **Community & institutional resilience:** Enable moderated, PII-redacted scam reporting, verified threat indicators, and an isolated partner sandbox contract.

---

## 4. Core Features Implemented

### Implemented
- **Homepage Live Checker Workbench (`/`):** Immediate Message and URL verification above the fold with synthetic sample chips, clipboard paste, privacy warnings, and real API execution.
- **Message Checker (`/check/message`, `POST /api/v1/analyze/message`):** Unicode normalisation, Bangla/Banglish/English preprocessing, automatic OTP/PIN/NID pattern redaction, rule-based risk evaluation, and 4-tier verdict output.
- **URL Checker (`/check/url`, `POST /api/v1/analyze/url`):** Static URL structure inspection, IDN/shortener checks, SSRF protection blocking private/local/dangerous schemes (`localhost`, `127.*`, `10.*`, `192.168.*`, `javascript:`, `file:`, `data:`), and defanged URL display.
- **Result Experience (`/results/[id]`, `GET /api/v1/results/[id]`):** Verdict summary, plain-language reasoning, grouped evidence with localized severity and signal reliability badges, recommended actions, explicit limitations, and user feedback (`POST /api/v1/feedback`).
- **Anonymous Scam Reporting (`/report`, `POST /api/v1/reports`):** Multi-category reporting workflow with consent checkboxes, automatic PII redaction, and moderation queue integration.
- **Awareness & Education Centre (`/learn`, `/learn/[slug]`, `/learn/what-to-do`, `/learn/quizzes`, `/learn/glossary`, `/learn/faq`):** Searchable Bangla/English safety guides, interactive quizzes, glossary, and FAQ.
- **Threat Intelligence Directory (`/intelligence`, `/intelligence/[id]`, `/intelligence/correction`):** Searchable directory of moderator-verified scam patterns, phishing domains, and advisories, plus public correction/appeal requests.
- **Authentication & RBAC (`/admin/login`, `/api/auth/[...all]`):** Better Auth email/password sign-in, TOTP and backup-code two-factor authentication (`twoFactor`), and least-privilege role enforcement (`public`, `authenticated_user`, `moderator`, `admin`, `system_operator`).
- **User Dashboard (`/dashboard/*`):** Authenticated overview, check history, submitted reports, saved guides, notifications, profile/privacy settings, and data export/deletion endpoints.
- **Admin & Moderation Portal (`/admin/*`):** Role-gated overview metrics, report moderation queue, threat-intelligence verification, corrections/appeals, audit logs, and system health.
- **Partner Sandbox & Developer Portal (`/developers`, `/api/partner/v1/*`):** Isolated sandbox API documentation and Bearer-authenticated endpoints with `Idempotency-Key` support.
- **Design System Foundation (`/dev/design-system`, `docs/DESIGN_SYSTEM.md`):** Centralized CSS tokens, WCAG 2.2 AA primitives, and development-only showcase.

### Partially Implemented / Optional / Planned
- **ML Classification Pipeline (`/api/internal/ml/classify`):** Fail-safe classification hook and model registry exist; rule-based heuristics remain primary until real-world model evaluation is completed.
- **Android Companion App (`android-app/`):** Expo React Native Share-to-Check core and security/API integration tests are implemented; full native store release packaging is pending.
- **External Integrations (Optional in Local Mode):** Upstash Redis rate limiting (falls back to in-memory locally), Resend email delivery (skipped in `APP_ENV=local`), and Sentry monitoring (disabled if `SENTRY_DSN` is unset).
- **Screenshot OCR & Phone Number Intelligence:** Not currently implemented as automated public features.

---

## 5. Supported Languages

- **Bangla (`bn` — default):** Primary user-facing experience across public pages, checker workflows, results, awareness guides, user dashboard, and admin portal.
- **English (`en`):** Full parity toggle in the site header (`বাংলা | EN`), persisted in `localStorage`.
- **Input Support:** Message analysis normalises Bangla, Banglish (Romanised Bangla), English, and mixed-script text.

---

## 6. How SAJAG Works

1. **Submit a message or link:** Users paste a suspicious SMS, chat message, or URL (with clear reminders never to submit PINs, OTPs, or passwords).
2. **Preprocess & redact:** Input text is normalised across Bangla/Banglish/English scripts, and detected OTP, PIN, or NID patterns are redacted before evaluation.
3. **Evaluate signals & evidence:** The orchestrator runs rule-based heuristics (`rules-1.0.0`), static URL structural checks, and verified threat-intelligence lookups.
4. **Return a transparent verdict:** Results are presented using SAJAG's four-tier verdict policy with plain-language reasons, next steps, and explicit limitations.

---

## 7. Four-Tier Verdict System

SAJAG avoids misleading binary "Safe / Unsafe" labels:

| Verdict | Meaning |
| :--- | :--- |
| **Likely scam** (`likely_scam`) | Strong, multiple warning signs consistent with known scam tactics were detected. |
| **Suspicious** (`suspicious`) | One or more meaningful warning signs exist; verify independently through official channels. |
| **No red flags found** (`no_red_flags_found`) | Available automated checks did not find known warning indicators. **This never guarantees that a message or link is safe.** |
| **Can't tell** (`cant_tell`) | Available information is insufficient or too ambiguous for a reliable assessment. |

---

## 8. Visual Previews & Screenshots

Committed screenshot assets are not yet stored in the repository. When adding visual previews for releases or academic evaluation, place them under `docs/assets/screenshots/` and reference them with relative paths:

- `docs/assets/screenshots/homepage-desktop.png` — Homepage hero & live checker workbench
- `docs/assets/screenshots/homepage-mobile.png` — Mobile (`360px`) homepage layout
- `docs/assets/screenshots/message-checker-result.png` — Message analysis & 4-tier verdict output
- `docs/assets/screenshots/url-checker.png` — URL checker & SSRF validation
- `docs/assets/screenshots/report-workflow.png` — Anonymous scam reporting form
- `docs/assets/screenshots/dashboard-admin.png` — Authenticated user & staff dashboards

---

## 9. Technology Stack

- **Framework:** Next.js `16.5.0` (App Router, Turbopack), React `19.3.1`, TypeScript `5.9.3`
- **Styling & Motion:** Tailwind CSS `4.3.5`, `class-variance-authority`, `lucide-react`, `motion`
- **Database & ORM:** PostgreSQL `16` (local Docker Compose / Neon serverless), Drizzle ORM `0.45.4`, `drizzle-kit` `0.31.11`
- **Authentication:** Better Auth `1.7.29` (Email/Password + `twoFactor` TOTP/backup codes)
- **Validation:** Zod `4.6.7`
- **Testing & Quality:** Vitest `4.1.0`, React Testing Library, Playwright `1.65.2`, `axe-core` `4.14.1`, ESLint `9`, Prettier `3`
- **Mobile Companion:** Expo / React Native (`android-app/`)

---

## 10. System Architecture

- **Frontend (`src/app/`, `src/components/`):** Next.js App Router pages combining Server Components for SSR/session guards and Client Components for interactive checking, localization, and dashboard views.
- **API Layer (`src/app/api/`):**
  - Public APIs (`/api/v1/analyze/{message,url}`, `/api/v1/results/[id]`, `/api/v1/reports`, `/api/v1/intelligence`, `/api/v1/awareness`, `/api/v1/feedback`, `/api/v1/health`, `/api/v1/health/ready`)
  - Auth APIs (`/api/auth/[...all]`)
  - Dashboard & Admin APIs (`/api/v1/dashboard/*`, `/api/v1/admin/*`)
  - Partner Sandbox APIs (`/api/partner/v1/*`)
- **Detection & Domain Services (`src/server/`):** Preprocessing/redaction, URL inspection & SSRF guard, rule engine, evidence fusion, verdict engine, reporting lifecycle, threat intelligence, RBAC permissions, rate limiting, and structured logging.
- **Database (`src/db/`):** Drizzle schema across domain tables (`identity`, `analysis`, `reports`, `intelligence`, `moderation`, `models`, `consent`, `audit`, `partners`, `dashboard`) and Better Auth tables (`user`, `session`, `account`, `verification`, `two_factor`).

---

## 11. Project Directory Structure

```text
SAJAG/
├── android-app/              # Expo React Native companion app & Vitest suite
├── docs/                     # Architecture, governance, design system & sprint docs
│   └── DESIGN_SYSTEM.md      # Stage 1 Sophisticated Digital Trust specification
├── scripts/
│   ├── local-setup.mjs       # Generates .env.local for local development
│   ├── seed-local-auth.mjs   # Dev-only local test account & MFA seeder
│   └── verify-staging.mjs    # Staging environment verification helper
├── src/
│   ├── app/                  # Next.js App Router pages & API route handlers
│   ├── components/           # Shared UI primitives, home, checker, results, shells
│   ├── config/               # Zod-validated client & server environment config
│   ├── db/                   # Drizzle client, schema definitions & SQL migrations
│   ├── features/             # Client-side feature service wrappers
│   ├── lib/                  # Auth client, localization context, PII redactor, utils
│   ├── server/               # Detection engines, orchestrator, auth, RBAC, logging
│   └── types/                # Shared TypeScript types
├── tests/
│   ├── e2e/                  # Playwright desktop & mobile E2E + axe-core + CWV specs
│   └── unit/                 # Vitest unit & integration test suites
├── docker-compose.yml        # Local PostgreSQL 16 service
├── drizzle.config.ts         # Drizzle Kit configuration
├── next.config.ts            # Security headers, CSP & Cache-Control rules
├── playwright.config.ts      # Playwright configuration
└── package.json              # Workspace scripts & dependencies
```

---

## 12. Prerequisites

- **Node.js:** `24.x` (see `.nvmrc`)
- **pnpm:** `12.26.0` (declared in `package.json` `packageManager`)
- **Docker & Docker Compose:** Required for local PostgreSQL 16 (unless pointing `DATABASE_URL` to another local PostgreSQL 16 instance)

---

## 13. Local Installation & Setup

1. **Clone the repository and install dependencies:**
   ```bash
   git clone <repository-url>
   cd SAJAG
   pnpm install --frozen-lockfile
   ```

2. **Create `.env.local` for local development:**
   ```bash
   pnpm local:setup
   ```
   This creates `.env.local` from local defaults with a randomly generated `BETTER_AUTH_SECRET` if `.env.local` does not already exist. (Alternatively, copy `.env.example` to `.env.local` and replace `BETTER_AUTH_SECRET` with a 32+ character random string.)

3. **Start local PostgreSQL:**
   ```bash
   docker compose up -d
   ```

4. **Apply database migrations:**
   ```bash
   set -a && source .env.local && set +a
   pnpm db:migrate
   ```

5. **Start the development server:**
   ```bash
   pnpm dev
   ```
   Open `http://localhost:3000`.

6. **Verify health endpoints:**
   ```bash
   curl http://localhost:3000/api/v1/health
   curl http://localhost:3000/api/v1/health/ready
   ```

7. *(Optional)* **Seed local development accounts for `/dashboard` and `/admin` testing:**
   With `pnpm dev` running:
   ```bash
   node scripts/seed-local-auth.mjs
   ```
   This strictly dev-only script refuses to run outside local development (`NODE_ENV=production` or non-local DB hosts) and creates `user@sajag.local`, `moderator@sajag.local`, and `admin@sajag.local` with an ephemeral runtime password printed to stdout.

---

## 14. Environment Configuration

See [`.env.example`](.env.example) for the complete list of variables:

| Variable | Required Locally | Purpose |
| :--- | :--- | :--- |
| `NODE_ENV` | Yes (`development`) | Runtime mode |
| `APP_ENV` | Yes (`local`) | Environment boundary (`local`, `development`, `staging`, `production`) |
| `NEXT_PUBLIC_APP_URL` | Yes | Public base URL (`http://localhost:3000`) |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `DATABASE_URL_UNPOOLED` | Yes | Direct PostgreSQL connection string for Drizzle migrations |
| `BETTER_AUTH_SECRET` | Yes (32+ chars) | Session signing secret |
| `BETTER_AUTH_URL` | Yes | Better Auth base URL (`http://localhost:3000`) |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Optional | Distributed rate limiting (falls back to in-memory locally) |
| `RESEND_API_KEY` / `RESEND_FROM_EMAIL` | Optional | Email notifications (disabled in `APP_ENV=local`) |
| `SENTRY_DSN` / `SENTRY_ENVIRONMENT` / `SENTRY_RELEASE` | Optional | Error tracking (disabled if unset) |

---

## 15. PostgreSQL & Database Migrations

`docker-compose.yml` provisions `postgres:16-alpine` (`sajag-local-postgres`) on port `5432`.

```bash
# Generate SQL migrations after schema edits in src/db/schema/
pnpm db:generate

# Verify migration consistency
pnpm exec drizzle-kit check

# Apply migrations (ensure DATABASE_URL is exported from .env.local)
set -a && source .env.local && set +a && pnpm db:migrate
```

---

## 16. Development Commands

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Start Next.js development server with Turbopack |
| `pnpm build` | Build production Next.js bundle |
| `pnpm start` | Start built production Next.js server |
| `pnpm local:setup` | Generate local `.env.local` configuration |
| `pnpm db:generate` | Generate Drizzle SQL migrations |
| `pnpm db:migrate` | Apply Drizzle migrations to PostgreSQL |
| `pnpm format` | Format codebase with Prettier |
| `pnpm format:check` | Check Prettier formatting |
| `pnpm typecheck` | Run TypeScript compiler check (`tsc --noEmit`) |
| `pnpm lint` | Run ESLint across the repository |

---

## 17. Testing & Quality Checks

Run the full verification suite locally:

```bash
pnpm format:check
pnpm exec drizzle-kit check
pnpm typecheck
pnpm lint
pnpm test
pnpm exec vitest run --config android-app/vitest.config.ts
pnpm build
PLAYWRIGHT_HTML_OPEN=never pnpm exec playwright test --project=chromium --project=mobile-chrome --reporter=list --workers=2
```

- **Unit & Integration (`pnpm test`):** Vitest suite covering preprocessing, URL validation/SSRF, rule engine, verdict engine, fusion, RBAC, reporting, intelligence, dashboard, and UI/accessibility (`axe-core`).
- **Android (`android-app/vitest.config.ts`):** Verifies Share-to-Check confirmation, HTTPS enforcement, offline cache boundaries, and API integration.
- **Playwright E2E (`tests/e2e/`):** Tests live message/URL checker flows, mobile navigation, admin auth redirects, WCAG 2.2 AA (`axe-core`), and Core Web Vitals (`LCP` and `CLS`) on Desktop Chrome and Mobile Chrome.

---

## 18. Security & Privacy Considerations

- **No Raw Credential Storage:** Public checks do not store user passwords, PINs, OTPs, or NID numbers; detected secrets are redacted prior to analysis.
- **SSRF Protection:** URL checks inspect structure statically without fetching arbitrary user-submitted URLs in the browser or server, and block private IP ranges and unsafe URI schemes.
- **HTTP Security Headers (`next.config.ts`):** Enforces `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, and `Cache-Control: no-store` on `/api/*`, `/dashboard/*`, and `/admin/*`.
- **Staff MFA & RBAC:** Moderator and admin routes enforce Better Auth session checks, `twoFactor` MFA verification, and permission assertions (`src/server/admin/permissions.ts`).

---

## 19. Current Limitations

- **Heuristic & Indicator Scope:** Detection currently relies on rule-based patterns, URL structural heuristics, and curated threat indicators; real-world detection accuracy has not yet been statistically benchmarked at national scale.
- **Not a Safety Guarantee:** `No red flags found` means known indicators were not detected—not that a message, sender, or domain is legitimate.
- **No Institutional Verification:** SAJAG has no direct access to private bank, MFS (bKash, Nagad, Rocket), or telecom systems.
- **Local vs. External Services:** Local development runs without Upstash Redis, Resend email delivery, or Sentry; staging/production deployment requires provisioning those environment variables.

---

## 20. Development Roadmap

- **Completed:** Core Next.js platform, PostgreSQL/Drizzle schema, Better Auth + 2FA login, message & URL checkers, 4-tier verdict engine, anonymous reporting, awareness centre, threat-intelligence directory, user/admin dashboards, Stage 1 Design System Foundation (`docs/DESIGN_SYSTEM.md`), and Stage 2 Homepage Redesign.
- **Next:** Migrate remaining secondary pages to the Stage 2 design system, populate committed visual screenshots in `docs/assets/screenshots/`, validate ML baselines on curated Bangla/Banglish datasets, and complete staging deployment & closed-alpha evaluation.

---

## 21. Contributing

1. Ensure Node.js `24` and `pnpm 12.26.0` are installed.
2. Create a feature branch from `main`.
3. Follow the design tokens and component standards in [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).
4. Never commit `.env.local`, secrets, API keys, or real user data.
5. Verify your changes pass `pnpm format:check`, `pnpm typecheck`, `pnpm lint`, `pnpm test`, and `pnpm build` before opening a pull request (see `.github/workflows/ci.yml`).

---

## 22. Documentation Index

- [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) — SAJAG Design System Foundation (*Sophisticated Digital Trust*)
- [`docs/00-project-overview/`](docs/00-project-overview/) — Project vision and roadmap
- [`docs/08-security-and-privacy/`](docs/08-security-and-privacy/) — Threat model and privacy architecture
- [`docs/21-execution-tracking/`](docs/21-execution-tracking/) — Master execution tracker and decision logs
- [`docs/32-android/`](docs/32-android/) — Android companion app architecture

---

## 23. License & Project Status

- **Status:** Active local development & UI refinement (`private: true` in `package.json`).
- **License:** No open-source license file is currently included in this repository; all rights reserved by the SAJAG project maintainers unless otherwise specified.
