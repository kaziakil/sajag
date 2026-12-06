# SAJAG (সজাগ) — Complete Data Inventory & Classification

**Date:** 2026-12-06

| Category | Data Elements | Persistent in DB? | Sensitivity |
| :--- | :--- | :--- | :--- |
| **A. User & Identity** | `users` (`id`, `email`, `display_name`, `status`, `lang_pref`) — *admin/mod only in MVP* | Yes | Confidential |
| **B. Auth & Sessions** | Better Auth `sessions`, `accounts`, MFA state (`DEC-006`) | Yes | Highly Sensitive |
| **C. Analysis Submissions** | Raw message text / URL | **No (Transient in-memory only)** | Highly Sensitive |
| **D. Analysis Results** | `analysis_records` (`id`, `input_type`, `detected_lang`, `verdict`, `latency_ms`, `version_ids`) | Yes (metadata only) | Internal |
| **E. Detection Evidence** | `detection_signals` (`id`, `analysis_id`, `reason_code`, `engine`, `severity`, `provenance`) | Yes (no raw text) | Internal |
| **F. Scam Reports** | `scam_reports` (`id`, `category`, `redacted_content`, `extracted_url`, `status`, `consent_id`) | Yes (redacted only) | Confidential |
| **G. Threat Intelligence** | `threat_indicators` (`id`, `type`, `normalised_value`, `status`, `source_id`, `expires_at`) | Yes (`verified` public) | Public (`verified`) / Confidential (`unverified`) |
| **H. Moderation & Audit** | `moderation_actions`, `audit_logs` (`actor_id`, `from_state`, `to_state`, `reason`) | Yes (immutable) | Confidential |
| **I. User Feedback** | `user_feedback` (`id`, `analysis_id`, `decision_outcome`, `helpful`, `redacted_note`) | Yes | Internal |
| **J. Consent & Privacy** | `consent_records` (`id`, `subject_ref`, `purpose`, `policy_version`, `granted`, `timestamps`) | Yes | Confidential |
| **K. AI/ML & Rulesets** | `ruleset_versions`, `model_versions` (metadata only — weights live outside DB) | Yes | Internal |
| **L. Analytics** | `analytics_events` (non-PII aggregate counts, no raw text/URLs) | Yes / External | Internal |
