# 10 — Technical Scalability Architecture

- **Current Modular Monolith (Keep through 100k MAU):** Next.js App Router on Vercel (`sin1`), Neon PostgreSQL (pooled runtime + read replica only when query metrics justify), Upstash Redis rate limiting/caching.
- **Selective Extraction Candidates (Only When Bottlenecks Proven):**
  1. Dedicated ML inference worker (GPU/Cloud Run) if transformer models exceed serverless memory/latency limits.
  2. Durable background job worker (Trigger.dev/Inngest) for intel expiry, campaign clustering, and bulk exports.
- Avoid premature microservices or database sharding.
