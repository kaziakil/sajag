# Data Export and Account Deletion

## 1. Self-Service Data Export (`POST /api/v1/dashboard/data/export`)
`generateUserDataExport` compiles a JSON export scoped strictly to the authenticated `ownerUserId`, containing profile, consent settings, notification preferences, check history, submitted reports (without internal notes), saved resources, and notifications.

## 2. Account Deletion Workflow (`POST /api/v1/dashboard/data/delete`)
`requestAccountDeletion` transitions `accountStatus` to `"deletion_pending"`, records an `AccountDeletionRequest` with timestamp, and clears personal dashboard records in the service store while preserving anonymised/aggregated threat-intelligence integrity where applicable.
