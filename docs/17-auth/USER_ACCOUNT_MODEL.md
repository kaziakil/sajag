# SAJAG (সজাগ) — User Account Model

| Field | Value |
| --- | --- |
| **Document ID** | `AUTH-03` |
| **Schema** | `src/db/schema/identity.ts` (`users`, `roles`, `user_roles`) |

---

## Identity & Lifecycle

- **Minimal Staff Fields:** `id` (`uuid`), `email` (unique), `displayName`, `mfaEnabled`, `isActive`, `offboardedAt`, `createdAt`, `updatedAt`.
- **Anonymous Visitors:** Never represented as fake rows in `users`.
- **Public Consumer Accounts:** Deferred post-MVP (`DEC-015`, `DEC-021`).
