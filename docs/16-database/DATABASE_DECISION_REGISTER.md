# SAJAG (সজাগ) — Database Decision Register

| Field | Value |
| --- | --- |
| **Document ID** | `DB-IMPL-17` |

---

## Decisions (`DEC-045`–`DEC-046`)

| ID | Topic | Decision | Rationale | Status |
| :--- | :--- | :--- | :--- | :--- |
| **`DEC-045`** | Clean 15-Table Baseline Migration | Replace unapplied 3-table draft `0000` with clean 15-table `0000_stale_jamie_braddock.sql` (`14` core tables + `analytics_events`). | No DB had been migrated yet; keeps initial migration clean and complete. | **Proposed** |
| **`DEC-046`** | Non-Cascading Audit & Consent FKs | Enforce `onDelete: "restrict"` on `audit_logs`, `moderation_actions`, `scam_reports.consent_id`, and `analysis_records` version FKs. | Prevents accidental deletion of compliance, consent, or provenance history. | **Proposed** |
