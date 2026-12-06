# Security Settings

## 1. Session & Authentication Reuse
User authentication reuses Better Auth (`getAuth`, `isAuthConfigured`) and SAJAG's existing session infrastructure.

## 2. Cache & Transport Protections
All `/api/v1/dashboard/*` responses set `Cache-Control: no-store` to prevent shared-device or intermediary caching of private history, reports, exports, or account settings.
