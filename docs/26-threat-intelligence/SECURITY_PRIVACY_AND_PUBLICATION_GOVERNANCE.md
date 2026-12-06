# Security, Privacy, and Publication Governance

## Verified Controls
- Unverified candidates, expired indicators, and revoked indicators are excluded from `GET /api/v1/intelligence`, `GET /api/v1/intelligence/[id]`, and `ThreatIntelligenceService`.
- Separation of duties blocks self-verification/self-publication (`403 AUTHORISATION_ERROR`).
- Personal phone numbers are masked/hashed (`normalisePhonePrivacyPreserving`) and excluded from public listings.
