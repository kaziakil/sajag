# Report Moderation Workspace

## Capabilities (`src/server/admin/operations.ts` & `/admin/reports`)
Supports paginated queue listing (`listModerationQueue`), lifecycle-validated transitions (`moderateReportStatus` via `assertReportTransition`), mandatory reason notes, immutable status history, and audit logging.
