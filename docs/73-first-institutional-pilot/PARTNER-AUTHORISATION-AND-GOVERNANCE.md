# Partner Authorisation and Governance (Branch B — Preparatory) — SAJAG

- **Real Partner Authorisation Status:** **Blocked / Not Present** (No legal entity, signed contract, or owner authorization exists yet).

## Shared Responsibility Matrix (Required Before Branch A)
| Area | SAJAG Responsibility | Partner Responsibility |
| :--- | :--- | :--- |
| API Integration | Maintain `/api/partner/v1/*` & `/developers` | Implement client, `Idempotency-Key`, error handling |
| Authentication | Issue/hash/rotate/revoke partner keys | Protect `Bearer` token; never embed in client bundles |
| Data Handling | PII redaction, 4-verdict output, `no-store` | Submit only lawfully authorised/de-identified inputs |
| Security & Monitoring | Platform RBAC/sandbox isolation & service logs | Partner-side access control & abuse monitoring |
| Incident & Termination | Investigate/notify & execute `terminateSandboxPartner` | Escalate P0/P1 issues & purge retired keys |
