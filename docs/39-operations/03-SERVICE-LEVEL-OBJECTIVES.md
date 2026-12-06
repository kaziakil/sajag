# 03 — Service Level Objectives (Provisional)

> Note: Provisional engineering targets, not contractual SLAs. Availability != detection accuracy.

| SLI | Provisional Target | Error Budget / Trigger |
|---|---|---|
| Public App & Analysis API Availability | `99.5%` monthly | `errorBudgetBreached` when `< 99.5%` (`>= 20` reqs) |
| Synchronous Analysis p95 Latency | `< 3,000 ms` | Alert on sustained >3s p95 |
| `Can't tell` Surge Guardrail | `< 25%` of completed analyses | `cantTellSurgeAlert` when `> 25%` (`>= 10` checks) |
| Critical Incident Acknowledgement | `<= 15 min` (during staffed coverage) | Escalate to Product Owner |

When error budget is breached, freeze non-critical feature releases and prioritise reliability fixes.
