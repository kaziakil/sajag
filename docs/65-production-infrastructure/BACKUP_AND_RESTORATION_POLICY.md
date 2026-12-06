# Backup and Restoration Policy — SAJAG

## 1. Proposed Recovery Objectives
- **Proposed RPO (Recovery Point Objective):** `<= 1 hour` (leveraging Neon PostgreSQL point-in-time recovery / WAL history once `DEC-012` is provisioned).
- **Proposed RTO (Recovery Time Objective):** `<= 2 hours` for database branch/snapshot restore and Vercel re-alias.
- **Status:** **Proposed only** — demonstrated RPO/RTO timing cannot be claimed until an isolated restoration drill runs against `DEC-012` Neon staging.

## 2. Backup Scope & Retention
| Asset | Backup Mechanism | Retention (Proposed) | Access / Encryption |
| :--- | :--- | :--- | :--- |
| PostgreSQL (Reports, Intel, Audit, Users) | Neon PITR + scheduled logical `pg_dump` export | `30 days` (staging/prod) | Encrypted at rest; restricted owner/operator IAM |
| Application Code & Migrations | Git (`main`, RC tags, `src/db/migrations/`) | Indefinite | Protected GitHub branch |
| Env Vars & Secrets | Encrypted password/secret manager | Versioned | Never stored in Git |
| File / Object Storage | Disabled in `v1.0.0-rc.1` | N/A | N/A |

## 3. Isolated Restoration Test Status
- **Status:** **Blocked by external access (`DEC-012`)** — No live Neon PostgreSQL instance is provisioned in this workspace. Upon `DEC-012` provisioning, execute Neon branch restore -> `pnpm db:migrate` check -> `SELECT count(*)` referential integrity check -> `/api/v1/health/ready` verification in staging (never over production).
