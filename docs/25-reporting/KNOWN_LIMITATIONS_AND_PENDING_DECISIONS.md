# Known Limitations and Pending Decisions

## Deferred / Pending
1. **Database Provisioning (`DEC-012`):** `POST /api/v1/reports` returns `503 DATABASE_ERROR` until Neon PostgreSQL is provisioned.
2. **Evidence File Attachments (`DEC-052`):** Deferred until managed private object storage (Vercel Blob / R2, `DEC-010`) and scanning are configured.
3. **Consumer Report History (`/account/reports`):** Deferred with consumer accounts (`DEC-047`).
