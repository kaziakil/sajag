# Admin Governance Integration

## Controls
`getPlatformHealthStatus` (`GET /api/v1/admin/system-health`) exposes active `versions` (`rules-1.0.0`, `fusion-1.0.0`, `policy-1.0.0`, `intel-1.0.0`) to authorised `admin` and `system_operator` roles. Threshold, rule, and model promotion controls require RBAC + audit logging.
