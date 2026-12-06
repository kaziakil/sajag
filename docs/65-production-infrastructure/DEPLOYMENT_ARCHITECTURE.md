# Deployment Architecture — SAJAG

## 1. Modular Monolith Architecture
SAJAG runs as a single Next.js `16.5.0` App Router modular monolith on Vercel (`sin1` Singapore region in `vercel.json`), eliminating cross-service orchestration overhead while maintaining strict internal module boundaries (`import "server-only"`).

- **Static / Edge-Cacheable Routes (`21/21` verified in `pnpm build`):** `/`, `/about`, `/help`, `/how-it-works`, `/learn`, `/learn/faq`, `/learn/glossary`, `/learn/quizzes`, `/learn/what-to-do`, `/privacy`, `/terms`, `/check/message`, `/check/url`, `/report`, `/intelligence`, `/admin/login`.
- **Dynamic Server Routes:** `/api/v1/*`, `/api/auth/[...all]`, `/api/internal/ml/classify`, `/results/[id]`, `/dashboard/*`, `/admin/*` (all protected by `Cache-Control: no-store`).

## 2. Managed Infrastructure Services
| Service | Purpose | Provider | Auth Mechanism | Failure Behaviour |
| :--- | :--- | :--- | :--- | :--- |
| **App Hosting** | SSR, RSC, API Route Handlers | Vercel (`sin1`) | GitHub / `VERCEL_TOKEN` | Vercel edge rollback to previous deployment |
| **Database** | Users, analysis, reports, intel, audit | Neon PostgreSQL (`neon-http`) | `DATABASE_URL` (`sslmode=require`) | `/api/v1/health/ready` returns `503`; no fake success |
| **Rate Limit / Cache** | Fixed-window API rate limits | Upstash Redis REST | `UPSTASH_REDIS_REST_TOKEN` | Currently `unconfigured_bypass` fallback; requires alert in prod |
| **Authentication** | Sessions, staff MFA | Better Auth | `BETTER_AUTH_SECRET` | `isAuthConfigured()` fails closed when absent |
| **Email / Monitoring** | Transactional email / errors | Resend / Sentry | `RESEND_API_KEY` / `SENTRY_DSN` | Pending `DEC-012` provisioning |

## 3. Regional Considerations (Bangladesh User Base)
- `vercel.json` targets **`sin1` (Singapore)** — the closest major Tier-1 cloud PoP to Bangladesh, balancing low RTT to Dhaka/Chattogram with Neon/Upstash regional co-location.
- **Co-location Rule:** Provision Neon PostgreSQL and Upstash Redis in **Singapore (`ap-southeast-1` / `sin1`)** during `DEC-012` to avoid cross-region DB RTT penalties.
