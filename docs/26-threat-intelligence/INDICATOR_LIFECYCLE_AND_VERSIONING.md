# Indicator Lifecycle and Versioning

## State Machine (`src/server/intelligence/lifecycle.ts`)
Supports `candidate -> under_verification -> more_evidence_required | verified | rejected -> published -> expired | revoked | withdrawn`. `isIndicatorActive` rejects unverified, expired (`expiresAt <= now`), and revoked records.
