# Security, Privacy, and Governance

## Verified Controls
- **Zero Retired Labels / Zero Arbitrary Probabilities:** Verified by regex assertions across serialized `VerdictAssessment` payloads.
- **Zero Raw Content Persistence:** `saveAnalysisAssessment` writes only `id`, `inputType`, `detectedLang`, `verdict`, `latencyMs`, and `reasonCode`s.
- **Policy Governance:** `updateClassificationPolicy` enforces `assertRole(session, ["admin", "system_operator"])`, rejects `reviewed: false`, and logs to `policyAuditTrail`.
- **Feedback Isolation:** `POST /api/v1/feedback` redacts accidental secrets in notes and stores feedback separately in `user_feedback`.
