# SAJAG (সজাগ) — Incident Response & Data Breach Plan

**Date:** 2026-12-06  
*(Do not invent statutory notification deadlines; verify breach-notification timelines with Bangladesh legal counsel under **Personal Data Protection Act, 2026 (Act No. 63 of 2026)**.)*

---

## 10-Step Response Lifecycle
1. Detection → 2. Triage (`SEV-1` Crit / `SEV-2` High / `SEV-3` Med) → 3. Containment (Upstash kill switch, revoke sessions/secrets, hide disputed intel) → 4. Evidence Preservation (non-PII audit logs) → 5. Investigation → 6. Eradication → 7. Recovery (Neon PITR / immutable Vercel rollback) → 8. Impact Assessment → 9. Legal/Owner Notification Assessment → 10. Post-Mortem in `docs/12-project-reports/`.

- **Escalation Authority:** Project Owner holds sole authority to approve external, user, or regulatory notifications.
