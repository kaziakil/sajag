# Admin Intelligence Management

## RBAC & Auditability
`submitIntelligenceCandidate` and `transitionIndicatorLifecycle` enforce `assertRole` (`moderator`, `admin`, `system_operator`), enforce separation of duties, and preserve `reviewedByUserId`, `lastVerifiedAt`, `publishedAt`, and `revocationReason`.
