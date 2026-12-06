# SAJAG (সজাগ) — Database Design Decision Brief

**Date:** 2026-12-06  
**Prepared For:** Project Owner  
**Recommendation:** **CONDITIONAL GO**

---

## 1. Summary
Designed a 14-table normalised PostgreSQL / Drizzle ORM schema (`UUID` PKs, UTC `TIMESTAMPTZ`, strict separation of private `scam_reports` from public `verified` `threat_indicators`, zero raw message storage on basic checks, immutable `moderation_actions` and `audit_logs`), paired with Upstash Redis for rate limiting and public intel caching.

## 2. Decisions Requiring Owner Approval

1. **Schema & Privacy Baseline:** Approve the 14-table logical model and zero-raw-text `analysis_records` design.
2. **Retention Periods (`DATA_RETENTION_AND_DELETION_POLICY.md`):** Confirm proposed 30-day rejected / 90-day unverified report retention with Bangladesh legal counsel (*Act No. 63 of 2026*) before Gate B.
3. **Neon Plan & Region (`DEC-011`):** Confirm Neon region (`sin1`/`ap-southeast-1` vs `bom1`/`ap-south-1`) and Launch/Scale tier for Production PITR window before Gate C.
4. **Better Auth Schema Alignment (`DEC-006`):** Run the Better Auth + Drizzle + Neon compatibility spike before generating initial SQL migrations.

**Recommendation:** **CONDITIONAL GO** — ready to proceed to **Stage 4 Brand, UX/UI Prototype & Schema Implementation** once `DEC-006` and `DEC-011` spikes are approved.
