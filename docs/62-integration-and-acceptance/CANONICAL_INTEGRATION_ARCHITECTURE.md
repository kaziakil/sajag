# Canonical Integration Architecture

SAJAG operates as a clean modular monolith inside Next.js App Router:
`UI (src/app, src/components, src/features)` -> `API & Zod Validation (/api/v1/*)` -> `Orchestration & Domain Services (src/server/*)` -> `Drizzle Repositories (src/db/*)` -> `Neon PostgreSQL / Upstash Redis (DEC-012)`.
All server-only secrets and detection logic remain isolated via `server-only` and `parseServerEnv()`.
