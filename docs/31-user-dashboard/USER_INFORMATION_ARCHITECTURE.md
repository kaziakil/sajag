# User Information Architecture

## 1. Navigation Structure (`/dashboard/*`)
The personal dashboard uses `DashboardShell.tsx` with a focused sidebar/top navigation tailored to everyday users:
- `/dashboard` — Overview (recent checks, report count, saved articles, unread notifications, quick actions)
- `/dashboard/history` — Check History (filterable by verdict, input type, search query)
- `/dashboard/history/[id]` — Individual Check Result Revisit (evidence summary, guidance, redaction status)
- `/dashboard/reports` — Submitted Scam Report History (status timeline, category, no internal notes)
- `/dashboard/reports/[id]` — Individual Report Detail
- `/dashboard/saved` — Saved Awareness Resources (published guides only)
- `/dashboard/notifications` — Notification Centre (status updates, scam alerts, filterable)
- `/dashboard/settings` — Profile & Account Settings
- `/dashboard/settings/privacy` — Privacy & Optional Consent Controls
- `/dashboard/settings/data` — Data Export & Account Deletion

## 2. Bilingual Support
All dashboard labels, navigation links, status badges, and empty states support Bangla (`bn`) and English (`en`) via SAJAG's localisation patterns.
