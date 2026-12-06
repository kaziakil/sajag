# Personal Dashboard Specification

## 1. Overview Page (`/dashboard`)
Displays:
- Account summary (`displayName`, `preferredLanguage`, account status)
- Summary metrics: total saved checks, submitted reports, saved guides, unread notifications
- Recent check history list (links to `/dashboard/history/[id]`)
- Recent submitted reports list (links to `/dashboard/reports/[id]`)
- Quick actions: Check a Message, Check a URL, Submit a Report, Browse Awareness Guides

## 2. Empty States
When a user has no checks, reports, saved guides, or notifications, clear bilingual empty-state cards direct them to the corresponding public workflow without clutter.
