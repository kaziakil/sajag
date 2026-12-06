# Controlled Launch Rollout Plan — SAJAG

| Stage | Scope | Entry Criteria | Exit Criteria |
| :--- | :--- | :--- | :--- |
| **Stage 1 — Internal Readiness** | `DEC-012` staging rehearsal & restore drill | `v1.0.0-rc.1` CI green | Staging `/api/v1/health/ready` `200`, restore drill & `EX-04`/`EX-05` passed |
| **Stage 2 — Limited Public Availability** | Controlled soft release / Stage B–C cohorts | Stage 1 passed + Owner `Gate E` | Zero P0/P1 safety/privacy defects; BN/Banglish FPR/FNR acceptable |
| **Stage 3 — Wider Public Availability** | Open public web access + initial SEO/organic | Stage 2 passed + Owner `Gate G4` | Stable SLOs, moderation turnaround & Redis quotas healthy |
| **Stage 4 — National Awareness Expansion** | Active 30-day campaign & campus outreach | Stage 3 stability + budget approval | Sustained reliability & support capacity |

No stage advances automatically; each transition requires explicit owner approval.
