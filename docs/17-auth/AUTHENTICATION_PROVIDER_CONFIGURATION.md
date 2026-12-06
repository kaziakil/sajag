# SAJAG (সজাগ) — Authentication Provider Configuration

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-02` |
| **Files** | `src/server/auth/index.ts`, `src/app/api/auth/[...all]/route.ts`, `src/lib/auth/client.ts` |

---

## Compatibility & Configuration

- **Verified Compatible:** `better-auth@1.7.29` with `next@16.5.0`, `react@19.3.1`, and `drizzle-orm@0.45.4` via `better-auth/adapters/drizzle` (`provider: "pg"`).
- **Graceful Unconfigured Guard:** `isAuthConfigured()` checks `DATABASE_URL` and `BETTER_AUTH_SECRET`; `/api/auth/[...all]` returns `503 SERVICE_UNAVAILABLE` cleanly when unconfigured without crashing `next build`.
