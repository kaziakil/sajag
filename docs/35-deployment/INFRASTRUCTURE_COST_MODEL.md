# Infrastructure Cost Model

> Note: Order-of-magnitude planning assumptions only — not vendor quotations.

| Scenario | Vercel | Neon PostgreSQL | Upstash Redis | Email / Monitoring | Key Assumptions & Spike Risks |
|---|---|---|---|---|---|
| **Development / Closed Pilot** | Free / Hobby (\$0) | Free tier (\$0) | Free tier (\$0) | Free tiers (\$0) | <500 checks/day, synthetic/pilot traffic |
| **1,000 MAU** | Pro (\$20/mo) | Launch (~\$19/mo) | Pay-as-you-go (<\$10/mo) | Free / Starter (~\$0–20/mo) | ~10 checks/user/mo, ~1KB/check |
| **10,000 MAU** | Pro (\$20–40/mo) | Launch/Scale (~\$19–69/mo) | ~\$10–30/mo | ~\$20–50/mo | Rate-limit spikes during viral scam waves |
| **100,000 MAU** | Pro/Team + bandwidth | Scale (~\$69–200+/mo) | ~\$50–150/mo | ~\$50–150/mo | Requires strict Redis rate limiting & caching |
