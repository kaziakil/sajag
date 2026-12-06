# Environment Separation

| Environment | `APP_ENV` | Data & Secrets | Purpose |
|---|---|---|---|
| **Development** | `local` | Synthetic fixtures, local/in-memory or dev DB | Local feature implementation |
| **Testing** | `test` | Isolated synthetic fixtures, zero production data | Automated CI/Vitest/Playwright runs |
| **Staging** | `staging` | Separate Neon branch + Upstash instance, restricted access | Owner acceptance & release validation |
| **Production** | `production` | Dedicated production Neon + Upstash + secrets | Public service (gated by owner approval) |

Never reuse production secrets in dev/test or point Vercel Preview deployments at the production database.
