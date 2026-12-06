# Multi-Partner Architecture Assessment — SAJAG

- **Modular Monolith Verdict:** **Remains appropriate.** Extracting microservices for multi-partner routing is unnecessary and would increase operational failure modes.
- **Actual Scaling Thresholds Requiring Future Separation:**
  1. Replace in-memory `partner-sandbox.ts` maps with Neon PostgreSQL tables (`partner_orgs`, `partner_credentials`, `partner_usage_daily`) + Upstash Redis rate-limit keys (`sajag:partner:rl:{partnerId}`).
  2. Separate async queue workers only if sustained partner batch volume exceeds Vercel `maxDuration: 15s` synchronous limits.
