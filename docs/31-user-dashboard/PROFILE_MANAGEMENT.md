# Profile Management

## 1. Minimal Personal Data
`UserDashboardProfile` stores only minimal user-controlled fields:
- `userId` (from Better Auth session)
- `displayName`
- `preferredLanguage` (`"bn"` | `"en"`)
- `accountStatus` (`"active"` | `"deletion_pending"`)
- `createdAt`, `updatedAt`

## 2. Profile Updates
Users can update `displayName` and `preferredLanguage` via `/dashboard/settings` (`PATCH /api/v1/dashboard/settings`), validated by Zod schemas.
