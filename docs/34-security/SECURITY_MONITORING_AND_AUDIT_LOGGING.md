# Security Monitoring and Audit Logging

## 1. Monitored Events
- Authentication failures and staff portal access (`src/server/admin/`).
- Admin moderation, indicator verification, publication approvals, and revocations (`audit:read`).
- Unexpected server errors (`toSafeErrorResponse`) and API validation failures.

## 2. Log Hygiene
Structured JSON logs record `correlationId`, `inputType`, `language`, `charLength`, `redactedCount`, and `triggeredRuleCount`. Raw message bodies, URLs with sensitive parameters, OTPs, PINs, and session tokens are never logged.
