# SAJAG (সজাগ) — Threat-Intelligence Monitoring & Maintenance

**Date:** 2026-12-06

---

- **Scheduled Maintenance (Vercel Cron):**
  - **PhishTank Cache Refresh:** Periodic sync (respecting rate limits; never claim real-time feeds when source updates are batched).
  - **Expiration Sweep:** Daily job transitioning `verified` indicators past `expires_at` to `expired` with a `moderation_actions` audit entry.
- **Alerting:** Alert on feed sync failures (>24h stale), moderation queue backlog spikes, or high dispute/appeal rates.
- **Dispute SLA:** Any appealed indicator transitions immediately to `disputed` (hidden from public) until human re-verification completes.
