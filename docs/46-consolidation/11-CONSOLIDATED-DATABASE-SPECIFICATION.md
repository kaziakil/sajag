# 11 — Consolidated Database Specification

- **ORM & Schema (`src/db/schema/`):** Drizzle ORM targeting Neon PostgreSQL (`drizzle.config.ts`).
- **Strict Separation:** Raw user submissions (redacted), analysis results, detection evidence, unverified scam reports, intelligence candidates, verified/published intelligence, moderation audit logs, user dashboard records, and research datasets remain distinct entities with explicit retention and ownership (`ownerUserId`) rules.
- **Migration Policy:** Backward-compatible expand/contract migrations reviewed before execution (`DEC-012`).
