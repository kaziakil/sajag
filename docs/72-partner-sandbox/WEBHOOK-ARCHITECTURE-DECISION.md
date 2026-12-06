# Webhook Architecture Decision (ADR) — SAJAG

- **Decision:** **Defer webhook delivery in Sprint 25; use synchronous `POST /api/partner/v1/analyze/*` + polling `GET /api/partner/v1/results/[id]`**.
- **Rationale:** Current message and URL orchestration executes within `vercel.json` `maxDuration: 15s`. Introducing signed webhook retries, dead-letter queues, and endpoint verification without an active partner demanding asynchronous callbacks would add unnecessary operational complexity.
- **Reconsideration Trigger:** Stage 7+ partner pilot with batch or asynchronous enrichment workloads.
