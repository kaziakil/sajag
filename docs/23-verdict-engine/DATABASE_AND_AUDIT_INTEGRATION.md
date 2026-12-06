# Database and Audit Integration

## Persistence (`src/server/repositories/analysis.ts`)
- `saveAnalysisAssessment({ assessment, detectedLang })` persists minimal metadata (`id`, `inputType`, `detectedLang`, `verdict`, `latencyMs`) into `analysis_records` and signal codes into `detection_signals` when `DATABASE_URL` is configured.
- Raw submitted messages, raw URLs, and personal credentials are never persisted.
- Policy changes via `updateClassificationPolicy` append to `policyAuditTrail` (`policyVersion`, `actorUserId`, `timestamp`, `reason`).
