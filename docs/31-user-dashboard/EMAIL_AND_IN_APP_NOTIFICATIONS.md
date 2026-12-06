# Email and In-App Notifications

## 1. Preference Model (`NotificationPreferences`)
Users manage delivery preferences on `/dashboard/settings` via `GET/PATCH /api/v1/dashboard/settings`:
- `inAppReportUpdates` (default: `true`)
- `inAppScamAlerts` (default: `true`)
- `emailReportUpdates` (default: `false`)
- `emailScamAlerts` (default: `false`)

## 2. Transactional Email Status
In-app notifications are fully active in the application service layer. Outbound email delivery requires provisioning a transactional email provider (tracked alongside `DEC-012` / environment configuration); email toggles are persisted safely without claiming live SMTP delivery when unconfigured.
