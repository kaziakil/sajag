# SAJAG (সজাগ) — Account Settings & Deletion

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-10` |

---

## Scope & Offboarding

- Because public consumer accounts are out of MVP scope (`DEC-015`, `DEC-021`), self-service consumer account settings/deletion screens are deferred.
- Staff accounts support deactivation (`users.isActive = false`, `users.offboardedAt`) while preserving `moderation_actions` and `audit_logs` via `ON DELETE restrict`.
