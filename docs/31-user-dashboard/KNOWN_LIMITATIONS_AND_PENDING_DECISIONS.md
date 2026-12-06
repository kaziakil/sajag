# Known Limitations and Pending Decisions

## 1. Live Database Persistence (`DEC-012`)
Live PostgreSQL + Drizzle persistence for user dashboard records, saved resources, notifications, and deletion queues is deferred until `DEC-012` database provisioning is completed; current runtime uses the verified in-memory dashboard store.

## 2. Outbound Email Delivery
Email notification preference toggles (`emailReportUpdates`, `emailScamAlerts`) are persisted in user settings, but outbound transactional email dispatch requires configuring an SMTP/email provider in deployment.
