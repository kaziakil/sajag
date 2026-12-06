# Infrastructure Cost Model (Estimates) — SAJAG

> [!NOTE]
> Values below are **planning estimates** requiring validation against live billing dashboards once `DEC-012` accounts are provisioned. No paid plan upgrades are authorized without owner approval.

| Service | Minimal Pilot (Est./mo) | Early Growth ~10k MAU (Est./mo) | Higher Volume ~100k MAU (Est./mo) | Primary Cost Driver |
| :--- | :--- | :--- | :--- | :--- |
| **Vercel** | \$0 (Hobby) / \$20 (Pro if team/commercial) | \$20+ | \$20 – \$100+ | Bandwidth, serverless GB-hrs, team seats |
| **Neon PostgreSQL** | \$0 (Free tier) | \$19 (Launch) | \$69+ (Scale) | Compute hours, storage, PITR branches |
| **Upstash Redis** | \$0 (Free tier) | \$10 | \$30+ | Daily/monthly REST commands (rate limiting) |
| **Resend (Email)** | \$0 (Free tier) | \$0 – \$20 | \$20+ | Transactional notification volume |
| **Sentry** | \$0 (Developer) | \$26 (Team) | \$26 – \$80 | Error event quota |
| **Domain / DNS** | ~\$1 – \$2 (amortized) | ~\$1 – \$2 | ~\$1 – \$2 | Annual domain renewal (`EX-01`) |
| **Total Estimated Range** | **\$1 – \$22 / mo** | **\$76 – \$97 / mo** | **\$166 – \$301+ / mo** | Compute + error/rate-limit volume |

## Cost Controls
- Disable unnecessary SSR on static awareness pages (`21/21` static pages already pre-rendered).
- Keep `maxDuration: 15` and strict Zod input size bounds to prevent runaway compute.
