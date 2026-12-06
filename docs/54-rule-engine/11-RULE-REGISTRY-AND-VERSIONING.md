# 11 — Rule Registry and Versioning

**Work Package:** `ST06-PH20-WP01`  
**Implementation:** [src/server/detection/registry.ts](../../src/server/detection/registry.ts)

- Centralises `MESSAGE_RULES` and `URL_RULES` (`getAllRules`, `getActiveRules`, `getRuleById`).
- `setRuleActivation()` enforces `admin` or `system_operator` RBAC via `assertRole()`, blocks activating unreviewed rules (`!rule.reviewed`), and records every toggle in `ruleAuditTrail` with actor, role, timestamp, and reason.
