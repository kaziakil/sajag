# Partner Termination and Rollback Guide — SAJAG

- **Implemented & Verified (`src/server/ecosystem/partner-sandbox.ts`):**
  - **Temporary Suspension (`suspendSandboxPartner`):** Sets `org.status = "suspended"`; preserves audit/result state while immediately rejecting all API calls with HTTP `403 AUTHORISATION_ERROR`.
  - **Permanent Termination (`terminateSandboxPartner`):** Suspends org, revokes all active credentials (`401 AUTHENTICATION_ERROR`), and purges stored sandbox results (`sandboxResults`) while preserving immutable audit logs (`src/server/admin/audit.ts`).
- **Verified in Tests:** `tests/unit/ecosystem-partner.test.ts` (`403` on suspend, `401` on terminate).
