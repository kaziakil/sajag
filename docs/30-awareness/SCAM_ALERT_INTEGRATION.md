# Scam Alert Integration

## Reuse of Threat Intelligence (`listPublicScamAlerts`)
`LearnPage` loads verified public alerts directly from `src/server/intelligence/service.ts`, ensuring no duplicate alert dataset exists and expired/revoked alerts are excluded.
