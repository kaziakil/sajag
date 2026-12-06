# Integration Scope and Architecture (Branch B — Preparatory) — SAJAG

## Single-Pipeline Modular Architecture
```text
Partner Backend
  -> HTTPS + Authorization: Bearer <token> + Idempotency-Key
  -> /api/partner/v1/analyze/{message|url}
  -> authenticateSandboxPartner() + checkAndRecordPartnerUsage()
  -> orchestrateAnalysis() (shared preprocessing, rules-1.0.0, fusion-1.0.0, 4 verdicts)
  -> storeSandboxAnalysisResult() (partner-isolated)
  -> 200 JSON (sandbox: true, assessment, no raw user reports / moderator notes)
```
Partners never gain direct access to SAJAG PostgreSQL databases, `/api/v1/admin/*`, or private individual submissions.
