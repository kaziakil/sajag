# Infrastructure Scalability Report — SAJAG

- **Configured Architecture (`vercel.json`, `src/db/index.ts`, `src/server/rate-limit/limiter.ts`):** Vercel `sin1` (`maxDuration: 15s`), Neon serverless HTTP driver (`neon-http`) avoiding TCP pool exhaustion, and Upstash Redis REST rate limiting.
- **Scaling Blocker (`DEC-012`):** Live concurrent load testing (`Cohort 1 -> Cohort 2 (200–300) -> Cohort 3 (500–1,000)`), Redis throttling verification (`mode: "upstash"`), and Neon latency under load cannot be measured until `DEC-012` is provisioned. No paid plan upgrades are authorized without owner approval.
