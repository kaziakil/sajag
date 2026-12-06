# Admin Information Architecture

## Implemented Protected Routes
- `/admin` (Operations Overview & Notifications)
- `/admin/reports` (Report Moderation Queue)
- `/admin/intelligence` (Intelligence Verification & Publications)
- `/admin/corrections` (Corrections & Appeals)
- `/admin/audit-logs` (Append-Only Audit Logs)
- `/admin/system-health` (Platform Operations & System Health)
All routes enforce `requireAdminPageSession(path, permission)`.
