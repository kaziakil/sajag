# SAJAG (সজাগ) — Data Provenance & Auditability

| Field | Value |
| --- | --- |
| **Document ID** | `DB-IMPL-11` |

---

## Provenance & Lifecycle Separation

- `analysis_records` links to `ruleset_versions` and `model_versions` (`onDelete: "restrict"`).
- `threat_indicators` links to `intel_sources` (`commercial_allowed`, `license_type`, `reliability_tier`).
- `moderation_actions` and `audit_logs` record every state transition (`from_state` → `to_state`, `actor_id`, `reason`, `correlation_id`).
- User reports (`user_reported`) never automatically become `verified` indicators without explicit moderator action.
