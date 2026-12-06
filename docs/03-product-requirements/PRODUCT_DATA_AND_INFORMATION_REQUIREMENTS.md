# SAJAG (সজাগ) — Product Data & Information Requirements

**Date:** 2026-12-06  
*(Logical product requirements only; production Drizzle migrations are deferred to Stage 4 after Gate G1.)*

| Data Group | Purpose | Required Fields | Classification & Retention | Access |
| :--- | :--- | :--- | :--- | :--- |
| **Analysis Request (Transient)** | Perform message/URL check | `input_type`, `content` (max 2,000 chars) | **Transient only** — discarded immediately after response | In-memory server only |
| **Analysis Result (Response)** | Return verdict & guidance | `verdict` (1 of 4), `summary`, `reason_codes[]`, `evidence[]`, `limitations[]`, `actions[]`, `model_version`, `timestamp` | Not stored by default | Returned to requester (`no-store`) |
| **Feedback Record** | Measure North-Star usefulness | `verdict_type`, `decision_outcome` (`changed`/`confirmed`/`unsure`), `helpful`, `created_at` | Anonymous aggregate (no raw text) | Public write; Admin read |
| **Scam Report Queue** | Human moderation intake | `category`, `redacted_content`, `consent_research` (`bool`), `status` (`user_reported`), `created_at` | Restricted PII-redacted; purge raw on rejection/90d | Moderator / Admin RBAC |
| **Threat Indicator** | Verified domains/patterns | `type`, `normalised_value`, `status` (`verified`/`disputed`/`expired`), `evidence`, `reviewed_at` | Public read (`verified` only) | Admin write; Audit logged |
| **Audit Log** | Accountability & appeals | `actor_id`, `action`, `target_id`, `reason`, `timestamp` | Immutable | Admin only |
