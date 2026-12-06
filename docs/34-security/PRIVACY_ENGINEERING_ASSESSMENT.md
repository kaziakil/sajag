# Privacy Engineering Assessment

## 1. Data Minimisation & Purpose Limitation
- **Anonymous Checking:** Zero account profile, email, phone number, or location required.
- **On-Device & Server Redaction:** Sensitive tokens (OTPs, PINs, account numbers) are flagged before submission and redacted via `redactSensitiveTokens` before storage or logging.
- **Unbundled Consent:** `allowResearchTelemetry` and `allowModelImprovement` default to `false` and never restrict core checking.
- **Data Export & Deletion:** Self-service JSON export (`GET /api/v1/dashboard/data/export`) and deletion (`POST /api/v1/dashboard/data/delete`) remove mutable user profile, preferences, saved items, and notifications while retaining only anonymised statutory audit/report references where required.
