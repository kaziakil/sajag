# 07 — Alerting and Escalation

| Severity | Trigger | Owner & Coverage | Action |
|---|---|---|---|
| **Critical (SEV-1)** | Outage, DB down, security/data breach, harmful published intel | Engineering Lead -> Product Owner (staffed hours; best-effort off-hours) | Immediate containment / rollback / revoke indicator |
| **High (SEV-2)** | `errorBudgetBreached`, repeated ML failures, moderation backlog spike | Engineering / Moderation Lead | Same-day triage & mitigation |
| **Medium (SEV-3)** | `cantTellSurgeAlert`, p95 > 3s, storage growth | Engineering Lead | Investigate in weekly review |
| **Low (SEV-4)** | Deploy notifications, dependency updates | Engineering Lead | Routine tracking |

*(24/7 on-call is not claimed without dedicated staffing.)*
