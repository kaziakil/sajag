# SAJAG (সজাগ) — Database Backup & Recovery Plan

**Date:** 2026-12-06  
*(Proposed targets only; no backup/restore test has been executed yet because Production Neon is not provisioned.)*

---

- **Neon PITR:** Use Neon Point-in-Time Recovery (history window depends on selected Neon tier: Free vs Launch/Scale—must be verified at provisioning before Gate C).
- **Proposed Targets (For Owner Approval):**
  - **RPO:** ≤ 1 hour (continuous WAL/PITR on Production Neon).
  - **RTO:** ≤ 2 hours (branch restore + Vercel env switch).
- **Restore Testing:** Mandatory pre-launch restore drill into a staging Neon branch prior to **Gate G5 (Public Launch)**.
