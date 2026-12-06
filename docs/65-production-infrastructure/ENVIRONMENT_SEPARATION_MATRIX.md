# Environment Separation Matrix — SAJAG

| Dimension | Development (`local`) | Testing (`test`) | Staging (`staging`) | Production (`production`) |
| :--- | :--- | :--- | :--- | :--- |
| **Purpose** | Local engineering & feature work | Vitest, Playwright, CI security gates | RC validation, migration rehearsal, DR drill | Real users & moderated operations |
| **Code Branch** | Feature branches / `main` | PRs & CI (`ci.yml`) | `main` / RC tags | Approved release tag (`v1.0.0-rc.1+`) |
| **Database** | Local / synthetic seed | Isolated test/mocked DB | Dedicated Neon staging branch (`DEC-012`) | Dedicated Neon production project (`DEC-012`) |
| **Redis** | Optional / `unconfigured_bypass` | Mocked / isolated | Dedicated Upstash staging (`DEC-012`) | Dedicated Upstash production (`DEC-012`) |
| **Secrets** | `.env.local` (gitignored) | Ephemeral CI test env | Vercel Preview/Staging + GitHub `staging` env | Vercel Production + GitHub `production` env |
| **Data Classification** | Synthetic only | Synthetic deterministic fixtures | Synthetic / approved test data | Real user submissions (redacted) |
| **Access Control** | Developer local machine | Automated CI runners | Restricted team + preview protection | Owner-approved release (`workflow_dispatch`) |

## Non-Negotiable Isolation Rules
1. Preview deployments **never** receive production `DATABASE_URL`, `BETTER_AUTH_SECRET`, or `UPSTASH_REDIS_REST_TOKEN`.
2. `APP_ENV` and `NEXT_PUBLIC_APP_URL` must match the target environment so Better Auth callbacks never redirect preview traffic to production.
