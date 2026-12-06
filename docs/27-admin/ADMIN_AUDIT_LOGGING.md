# Admin Audit Logging

## Implementation (`src/server/admin/audit.ts` & `/admin/audit-logs`)
`recordAdminAuditEvent` appends `Object.freeze(...)` immutable `AdminAuditEvent` records (`eventId`, `actorId`, `actorRole`, `action`, `targetEntity`, `targetId`, `reason`, `result`, `correlationId`, `timestamp`). Access restricted to `audit:read` (`admin`, `system_operator`).
