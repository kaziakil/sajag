# Database Production Configuration

## 1. PostgreSQL & Drizzle (`drizzle.config.ts`, `src/db/`)
- **Provider:** Neon Managed PostgreSQL (`sslmode=require`).
- **Connection Strategy:** Pooled `DATABASE_URL` for serverless runtime; unpooled `DATABASE_URL_UNPOOLED` for schema migrations.

## 2. Controlled Migration Workflow
1. Review migration SQL (`drizzle-kit generate`).
2. Test against isolated staging/test database.
3. Verify backward compatibility (expand-then-contract for destructive changes).
4. Take Neon PITR snapshot / verify backup before applying.
5. Apply migration manually or in controlled release step — **never** run destructive migrations automatically on app startup.
