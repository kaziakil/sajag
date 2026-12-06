# Correction, Appeal and Revocation

## Workflow (`/intelligence/correction` & `POST /api/v1/intelligence/correction`)
Allows users or affected entities to submit structured correction/appeal requests (`inaccurate`, `resolved_or_expired`, `legitimate_entity`, `privacy_concern`) without auto-removing verified records until reviewed. Revocation via `transitionIndicatorLifecycle` immediately hides the indicator from public search and `ThreatIntelligenceService`.
