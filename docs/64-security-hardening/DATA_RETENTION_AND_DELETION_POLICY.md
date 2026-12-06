# Data Retention and Deletion Policy — SAJAG

## 1. Retention Principles
SAJAG applies purpose-bound minimal retention tailored to a high-trust Bangladeshi scam-verification platform:
1. **Unauthenticated Analysis Checks:** Ephemeral processing where possible; no unredacted secret storage.
2. **Authenticated Analysis History & Saved Items:** Retained only until user-initiated deletion via `/dashboard/settings/data` (`/api/v1/dashboard/data/delete`) or account closure.
3. **Scam Reports & Threat Indicators:** Reporter-identifying metadata minimized; message snippets redacted via `redactSensitiveTokens()`. Verified threat indicators are retained for public protection while allowing corrections/revocation via `/intelligence/correction`.
4. **Admin Audit Logs:** Retained for security accountability without storing user secrets.

## 2. Deletion & Export Execution Status
- **Implemented and verified in code/unit tests:** `generateUserDataExport()` and `requestAccountDeletion()` in `src/server/dashboard/service.ts`.
- **Blocked on `DEC-012`:** Scheduled database purge jobs / TTL cron verification on live PostgreSQL require `DEC-012` staging infrastructure.
