# Security Monitoring and Incident Response — SAJAG

## 1. Implemented Telemetry & Health Endpoints
- **Health & Readiness:** `/api/v1/health`, `/api/v1/health/ready`, `/api/v1/status`.
- **Admin Observability:** `/admin/system-health` and `/api/v1/admin/system-health` (RBAC-protected).
- **Admin Audit Trail:** `/admin/audit-logs`, `/api/v1/admin/audit-logs`, `src/server/admin/audit.ts`.
- **Operations Tests:** Verified by `tests/unit/operations-observability.test.ts` (`3/3` passing) and `tests/unit/admin-workspace.test.ts` (`4/4` passing).

## 2. Incident Response Runbook Summary
1. **Detection & Triage:** Monitor `5xx` spikes, rate-limit bursts, failed staff MFA attempts, and suspicious threat-intel edits in `/admin/audit-logs`.
2. **Containment:** Revoke compromised staff session/API keys, temporarily tighten rate limits, or set affected threat-intel indicator status to `retracted`.
3. **Eradication & Recovery:** Patch vulnerability, run full `pnpm test` + `pnpm audit --audit-level=high --prod` + `pnpm build`, and deploy cleanly.
4. **Live Alerting Blocker (`DEC-012`):** External log drain / Sentry / PagerDuty alerting webhooks require `DEC-012` staging/production environment provisioning.
