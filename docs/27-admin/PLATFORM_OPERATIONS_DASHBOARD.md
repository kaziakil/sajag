# Platform Operations Dashboard

## Route (`/admin/system-health` & `GET /api/v1/admin/system-health`)
Reports real configuration and runtime health (`apiStatus`, `databaseConfigured`, `redisConfigured`, `authConfigured`, `sentryConfigured`) restricted to `health:read` (`admin`, `system_operator`).
