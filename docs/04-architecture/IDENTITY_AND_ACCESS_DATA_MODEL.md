# SAJAG (সজাগ) — Identity & Access Data Model

**Date:** 2026-12-06

---

```mermaid
erDiagram
    USERS ||--o{ USER_ROLES : has
    ROLES ||--o{ USER_ROLES : defines
    USERS ||--o{ SESSIONS : owns
    USERS {
        uuid id PK
        text email UK
        text display_name
        boolean mfa_enabled
        text status
        timestamptz created_at
    }
    ROLES {
        uuid id PK
        text key UK
        text description
    }
```

- **Consumer Principle:** Public users perform checks without `users` or `sessions` records.
- **Better Auth Alignment (`DEC-006`):** `sessions` and `accounts` will map directly to Better Auth's Drizzle adapter tables once compatibility is verified, avoiding parallel auth tables.
