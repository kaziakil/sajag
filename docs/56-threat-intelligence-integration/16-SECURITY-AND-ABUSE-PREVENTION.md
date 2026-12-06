# 16 — Security and Abuse Prevention

**Work Package:** `ST06-PH22-WP01`

- RBAC (`assertRole`) restricts `transitionIndicatorLifecycle()` to authorised moderators/admins.
- `getPublicIndicatorById()` returns `null` for internal candidates, expired, and revoked records.
- Zero outbound URL fetching or external `fetch` calls occur during matching (`tests/unit/threat-intelligence.test.ts`).
