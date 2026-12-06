# 05 — Operational Dashboards

1. **System Health (`/admin/system-health` & `/api/v1/status`):** Availability, DB/Redis/Auth status, `errorBudgetBreached`, `p95LatencyMs`.
2. **Detection & Moderation (`/admin`, `/admin/reports`, `/admin/intelligence`):** Verdict distribution, `cantTellSurgeAlert`, `mlFallbacks`, report queue, and indicator expiry backlog.
3. **Cost & Usage (Provider Dashboards):** Vercel function invocations, Neon compute/storage, Upstash commands.
