# SAJAG (সজাগ) — Repository & Code Architecture

**Date:** 2026-12-06  
*(Aligns with existing `src/` foundation from Prompt 03.)*

---

## Modular Directory & Import Boundaries

```text
src/
├── app/          # Next.js App Router pages, layouts, /api/v1/ Route Handlers
├── components/   # Reusable UI (ui/, layout/, shared/) — Client Components only at leaves
├── features/     # Domain UI & client hooks (analysis/, reporting/, intelligence/, awareness/, admin/)
├── server/       # "server-only" domain services, repositories, detection, security, integrations
├── db/           # "server-only" Drizzle client, schema/, migrations/
├── lib/          # Pure shared helpers, Zod schemas, constants (VERDICT_TYPES)
├── hooks/        # Client React hooks
├── types/        # Shared TypeScript interfaces
└── config/       # Zod env validation (clientEnv vs serverEnv)
```

- **Strict Boundary Rule:** `components/` and `features/` may import from `lib/`, `types/`, and `hooks/`, **never** from `server/` or `db/`. All privileged modules carry `import "server-only"`.
