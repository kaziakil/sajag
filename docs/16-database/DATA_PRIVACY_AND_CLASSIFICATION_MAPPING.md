# SAJAG (সজাগ) — Data Privacy & Classification Mapping

| Field | Value |
| --- | --- |
| **Document ID** | `DB-IMPL-09` |

---

## Privacy-by-Design Enforcement

- **Prohibited Credentials:** Zero `otp`, `pin`, `password`, `nid`, or `raw_text` columns exist in `analysis_records`, `scam_reports`, `user_feedback`, or `analytics_events` (enforced by automated unit test `database-schema.test.ts`).
- **Consent Separation:** `scam_reports` requires a `consent_id` FK referencing `consent_records` (`moderation_review` vs `anonymised_research`) using pseudonymous `subject_ref`.
- **Unverified Isolation:** `scam_reports` (`user_reported`) is strictly separated from `threat_indicators` (`verified`).
