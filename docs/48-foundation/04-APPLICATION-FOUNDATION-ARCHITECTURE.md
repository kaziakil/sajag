# 04 — Application Foundation Architecture

**Work Package:** `ST06-PH14-WP01`

---

## 1. Repository Source Layout (`src/`)

The existing repository structure cleanly separates App Router routes, UI components, domain features, shared utilities, and server-only logic:

```text
src/
├── app/                # Next.js App Router pages, layouts, and API routes (/api/v1/*, /api/auth/*)
├── components/         # Reusable UI primitives, layout shell (header/footer), and domain components
├── config/             # Environment validation (env.ts)
├── db/                 # Drizzle ORM client, schema modules, fixtures, and SQL migrations
├── features/           # Feature-scoped UI and client modules
├── lib/                # Shared validation, API client, localization, constants, mock data, utils
├── server/             # Server-only services, repositories, logging, rate limiting, security, detection
└── types/              # Shared TypeScript definitions
```

---

## 2. Architectural Principles

- **Server Components by Default:** `src/app/` pages render on the server unless interactivity requires `"use client"`.
- **Server-Only Boundary:** `server-only` is installed and enforced for server secrets (`parseServerEnv` also guards `typeof window !== "undefined"`).
- **Clean Separation:** API route handlers validate inputs with Zod, delegate to `src/server/` services/repositories, and return standardized JSON envelopes.
