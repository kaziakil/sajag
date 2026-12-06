# 20 — Backup and Recovery Policy

- **PostgreSQL (Neon `DEC-012`):** Automated PITR backups encrypted at rest; reconciled with user deletion requests.
- **Redis (Upstash `DEC-012`):** Ephemeral rate-limit/cache state only; reconstructible on restart.
- **Verification:** Non-production export -> wipe -> restore verified in `tests/unit/security-hardening.test.ts`.
