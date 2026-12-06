# Verdict Output Schema

## `VerdictAssessment` (`src/server/verdict/types.ts`)
Returned inside `{ ok: true, data: VerdictAssessment }` (`200 OK`, `Cache-Control: no-store`) by `POST /api/v1/analyze/message` and `POST /api/v1/analyze/url`:
- `assessmentId`, `verdict` (`likely_scam | suspicious | no_red_flags_found | cant_tell`), `qualitativeConfidence`
- `summaryBn`, `summaryEn`, `mainReasonBn`, `mainReasonEn`
- `reasons`, `evidence`, `recommendedActions`, `limitationsBn`, `limitationsEn`
- `inputType`, `analysisStatus`, `assessmentPolicyVersion`, `ruleEngineVersion`, `aggregatorVersion`, `processingTimeMs`
