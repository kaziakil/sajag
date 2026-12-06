# 11 — Result API Contract

**Work Package:** `ST06-PH23-WP01`

`VerdictAssessment` (`src/server/verdict/types.ts`) is returned by `POST /api/v1/analyze/{message,url}` and includes `assessmentId`, `verdict`, `qualitativeConfidence`, `summaryBn`/`summaryEn`, `mainReasonBn`/`mainReasonEn`, `reasons`, `evidence`, `recommendedActions`, `limitationsBn`/`limitationsEn`, and version stamps (`assessmentPolicyVersion`, `ruleEngineVersion`, `aggregatorVersion`).
