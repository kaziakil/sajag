# 14 — Auditability and Reproducibility

**Work Package:** `ST06-PH23-WP01`

Every assessment preserves `assessmentPolicyVersion`, `ruleEngineVersion`, `aggregatorVersion`, and `FUSION_POLICY_VERSION`. Policy updates via `updateClassificationPolicy()` require `admin`/`system_operator` RBAC and append to `policyAuditTrail`.
