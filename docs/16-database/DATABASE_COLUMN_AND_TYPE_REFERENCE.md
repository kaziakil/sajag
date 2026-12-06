# SAJAG (সজাগ) — Database Column & Type Reference

| Field | Value |
| --- | --- |
| **Document ID** | `DB-IMPL-04` |

---

## Key Enum & Column Conventions

- **PostgreSQL Enums:** `role_key`, `artifact_status`, `consent_purpose`, `verdict_type`, `input_type`, `decision_outcome`, `report_status`, `indicator_status`.
- **Identifiers:** `uuid().defaultRandom().primaryKey()` (composite PK `(user_id, role_id)` on `user_roles`).
- **Timestamps:** `timestamp(..., { withTimezone: true }).defaultNow().notNull()`.
- **Full SQL DDL:** Maintained verbatim in `src/db/migrations/0000_stale_jamie_braddock.sql`.
