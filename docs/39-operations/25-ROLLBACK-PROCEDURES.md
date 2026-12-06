# 25 — Rollback Procedures

- **Web/API:** Promote previous immutable Vercel deployment; verify `/api/v1/status`.
- **Database:** Never assume app rollback reverts schema changes; use backward-compatible expand/contract migrations and Neon PITR restore if needed.
- **Android:** Halt Play Store staged rollout and ship hotfix build with incremented `versionCode`.
