# Admin Security and Privacy

## Verified Controls
- Every `/admin/*` SSR page invokes `requireAdminPageSession`, redirecting unauthenticated visitors to `/admin/login`.
- Every `/api/v1/admin/*` route enforces `assertAdminPermission` (`401`/`403`), never relying on client navigation hiding.
- Audit events are frozen (`Object.freeze`) and exclude raw PII.
