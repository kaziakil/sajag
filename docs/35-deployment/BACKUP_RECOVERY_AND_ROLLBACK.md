# Backup, Recovery and Rollback

## 1. Database Recovery & Testing
- Controlled export -> deletion -> snapshot restoration integrity verified in `tests/unit/security-hardening.test.ts`.
- Production relies on Neon PITR backups (once provisioned under `DEC-012`), reconciled with user deletion requests.

## 2. Web & Android Rollback
- **Vercel:** Instant deployment promotion/rollback to previous immutable deployment in Vercel Dashboard/CLI; never assume app rollback reverts destructive DB migrations.
- **Android:** Distributed APKs/AABs cannot be forcibly downgraded; maintain monotonic `versionCode`, backward-compatible `/api/v1/*` contracts, and emergency hotfix releases.
