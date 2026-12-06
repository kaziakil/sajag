# SAJAG (সজাগ) — Threat Indicator Data Lifecycle

**Date:** 2026-12-06

---

| Transition | Trigger & Actor | DB Updates & Audit | User-Visible Effect |
| :--- | :--- | :--- | :--- |
| `→ user_reported` | User submits report | Insert `scam_reports` (redacted) | Not public |
| `user_reported → under_review` | Moderator opens | Update status + `moderation_actions` | Not public |
| `under_review → corroborated` | ≥ 2 reliable signals | Insert/update `threat_indicators` + `moderation_actions` | Internal only |
| `corroborated → verified` | `intel_reviewer` approves | Set `status = verified`, `last_reviewed_at`, `expires_at = +90d` + `audit_logs` | Active in checks & `/intelligence` |
| `verified → disputed` | Appeal submitted | Set `status = disputed` immediately + `audit_logs` | **Immediately hidden** |
| `verified → expired` | Cron past `expires_at` | Set `status = expired` + `moderation_actions` | Excluded from high-confidence flags |
