# Intelligence Verification Workspace

## Capabilities (`/admin/intelligence` & `src/server/intelligence/service.ts`)
Enforces `intelligence:read`, `intelligence:verify`, `intelligence:publish`, and `intelligence:revoke` with separation of duties (`submittedByUserId !== verified.userId`), ensuring no unverified candidate can be published.
