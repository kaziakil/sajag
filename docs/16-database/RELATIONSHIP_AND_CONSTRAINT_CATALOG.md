# SAJAG (সজাগ) — Relationship & Constraint Catalog

| Field | Value |
| --- | --- |
| **Document ID** | `DB-IMPL-05` |

---

## Foreign Keys & Check Constraints

| Child Table | Parent / Rule | On Delete | Purpose |
| :--- | :--- | :--- | :--- |
| `user_roles` | `users.id` / `roles.id` | `cascade` / `restrict` | Staff RBAC mapping |
| `analysis_records` | `ruleset_versions.id`, `model_versions.id` | `restrict` | Reproducible verdict provenance |
| `detection_signals`, `user_feedback` | `analysis_records.id` | `cascade` | Ephemeral analysis child records |
| `scam_reports` | `consent_records.id` | `restrict` | Mandatory consent linkage |
| `scam_reports` | `scam_reports.id` (`duplicate_of_id`) | `set null` | Duplicate report clustering |
| `threat_indicators` | `intel_sources.id` | `restrict` | Source provenance & licensing |
| `moderation_actions`, `audit_logs` | `users.id` | `restrict` | Prevents deleting staff with audit history |
| **Checks** | `chk_analysis_latency_non_negative`, `chk_feedback_note_len`, `chk_report_content_len` | — | DB-level bounds enforcement |
