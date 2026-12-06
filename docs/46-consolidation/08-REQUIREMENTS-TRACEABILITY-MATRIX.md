# 08 — Requirements Traceability Matrix (Bidirectional)

| Req ID | Domain | Implementation Location | Test Evidence | Status |
|---|---|---|---|---|
| `PRD-01` / `DET-01` | Message & URL 4-verdict checking | `src/server/analysis/orchestrator.ts`, `detection/`, `verdict/`, `fusion/` | `message-check.test.ts`, `url-check.test.ts`, `verdict-engine.test.ts`, `unified-fusion.test.ts` | **Verified** |
| `TI-01` / `GOV-01` | Report -> Candidate -> Separate-duty publication | `src/server/reporting/`, `intelligence/`, `admin/` | `reporting.test.ts`, `threat-intelligence.test.ts`, `admin-workspace.test.ts` | **Verified** |
| `SEC-01` / `PRIV-01` | RBAC, IDOR, SSRF, PII redaction, HTTP headers | `next.config.ts`, `dashboard/service.ts`, `logger.ts` | `user-dashboard.test.ts`, `security-hardening.test.ts`, `operations-observability.test.ts` | **Verified** |
| `MOB-01` | Android Share-to-Check & minimal permissions | `android-app/` (`withSajagShareIntent.js`, `validators.ts`) | `android-app/tests/android-app.test.ts` (`5/5`) | **Code Verified (APK Pending)** |
| `OPS-01` / `IMP-01` | Deployment config, SLO telemetry, impact metrics | `vercel.json`, `status/route.ts`, `telemetry.ts`, `impact/metrics.ts` | `deployment-readiness.test.ts`, `impact-measurement.test.ts` | **Verified (Live Infra Pending)** |
