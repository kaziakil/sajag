# SAJAG (সজাগ) — Vercel Backend Deployment Configuration

| Field | Value |
| --- | --- |
| **Document ID** | `BE-15` |

---

## Serverless Compatibility

- **Stateless Handlers:** Zero reliance on local filesystem state or durable in-memory storage; uses Neon HTTP driver (`@neondatabase/serverless`) and Upstash Redis REST API.
- **Environment Isolation:** Separate `.env.local` (dev), Test, Preview, and Production environment variables; production migrations require explicit owner approval.
