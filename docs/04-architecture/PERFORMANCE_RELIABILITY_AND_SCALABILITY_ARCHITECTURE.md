# SAJAG (সজাগ) — Performance, Reliability & Scalability Architecture

**Date:** 2026-12-06

---

- **Latency Budgets:** Stage A `/api/v1/analyze/*` p50 ≤ 150ms, p95 ≤ 400ms; LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
- **Connection & Caching:** Neon HTTP/serverless driver (`@neondatabase/serverless`) avoids connection exhaustion; Upstash Redis caches PhishTank snapshots and rate-limit counters. Analysis endpoints strictly enforce `Cache-Control: no-store`.
- **Circuit Breakers & Graceful Degradation:** Bounded timeouts (e.g., 1.5s for external ML/intel). On timeout or outage, rules + allowlists still run, and uncertain requests return `Can't tell` with an explicit limitation notice—never `"No red flags found"` by default.
- **Progressive Scaling:** Designed for Stage 7 closed pilot without premature microservices; scales horizontally on Vercel serverless + Neon autoscaling.
