# Notification Preferences and Centre

Implemented in `/dashboard/notifications` and `GET`/`PATCH /api/v1/dashboard/notifications` (`src/app/api/v1/dashboard/notifications/route.ts`):
- Supports `reportUpdates`, `securityAlerts`, `publicScamAlerts`, and `emailEnabled` toggles.
- Supports `markAllRead` and single `notificationId` read state updates.
- Enforces Better Auth session ownership (`ownerUserId`) so users cannot read or mutate another user's notifications.
