# SAJAG (সজাগ) — Backend Architecture Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `BE-02` |
| **Stack** | Next.js `16.5.0` Route Handlers • TypeScript `5.9.3` • Drizzle ORM `0.45.4` • `@neondatabase/serverless` `1.2.2` • Zod `4.6.7` |

---

## Layered Modular Monolith

`Route Handler (src/app/api/v1/) → Service (src/server/services/) → Repository (src/server/repositories/) → Database (src/db/)`

Zero database queries exist in UI components or Route Handlers directly (except bounded `SELECT 1` ping inside `/api/v1/health/ready`).
