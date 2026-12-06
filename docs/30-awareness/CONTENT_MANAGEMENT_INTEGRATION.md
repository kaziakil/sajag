# Content Management Integration

## Reuse of Admin RBAC (`publishAwarenessArticle`)
Enforces `assertAdminPermission(session, "content:manage")` and requires non-empty `references` before transitioning an article to `"published"`.
