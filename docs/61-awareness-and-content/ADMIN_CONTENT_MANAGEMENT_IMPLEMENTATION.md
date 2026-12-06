# Admin Content Management Implementation

Editorial publishing (`publishAwarenessArticle()`) is protected by `assertAdminPermission(session, "content:manage")` inside SAJAG's RBAC permission matrix (`src/server/admin/permissions.ts`), preventing ordinary users from publishing or modifying educational content.
