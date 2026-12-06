# Rule Versioning and Governance

## Registry (`src/server/detection/registry.ts`)
- Every rule carries `version`, `active`, `reviewed`, and `activatedAt`.
- `getActiveRules(inputType)` only returns rules where `active === true && reviewed === true`.
- `setRuleActivation({ ruleId, active, session, reason })` enforces `assertRole(session, ["admin", "system_operator"])`, blocks activating any rule where `reviewed === false` (`MSG-IMP-LEGACY-001`), and appends an immutable `RuleAuditEntry` (`ruleId`, `previousActive`, `newActive`, `actorUserId`, `actorRole`, `timestamp`, `reason`).
- Supports immediate rollback by toggling `active` back to `false` or restoring a prior reviewed rule.
