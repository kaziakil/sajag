# Notification Centre

## 1. In-App Notification Feed
`/dashboard/notifications` displays user-scoped notifications (`UserNotificationItem`) sorted newest-first, covering:
- Report status updates
- Relevant verified scam alerts
- Account security/data-request confirmations

## 2. Read-State Controls
Users can mark individual notifications read (`markUserNotificationRead`) or mark all unread notifications read (`markAllUserNotificationsRead`), with ownership enforced on `ownerUserId`.
