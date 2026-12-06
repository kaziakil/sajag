# 17 — Security and Privacy

**Work Package:** `ST06-PH23-WP01`

- Server-only boundaries enforced via `import "server-only"`.
- Zero raw OTP/PIN/password/query-secret values exposed in explanations or logs.
- RBAC-protected `updateClassificationPolicy()` prevents unreviewed policy deployment.
