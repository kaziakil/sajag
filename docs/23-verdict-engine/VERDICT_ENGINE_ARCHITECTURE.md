# Verdict Engine Architecture — SAJAG

## Overview
SAJAG's verdict engine (`src/server/verdict/`, policy `policy-1.0.0`) transforms `AggregatedDetectionOutput` into one of four conservative, evidence-backed public classifications (`likely_scam`, `suspicious`, `no_red_flags_found`, `cant_tell`).

## Pipeline Integration
```text
orchestrateAnalysis -> preprocessMessage / preprocessUrl
  -> runRuleEngine (rules-1.0.0 + agg-1.0.0)
  -> assessVerdict (policy.ts + explanations.ts)
  -> Best-effort metadata persistence (saveAnalysisAssessment)
  -> 200 OK VerdictAssessment -> VerdictResultCard
```

## Separation of Concerns
- Verdict logic lives exclusively in `src/server/verdict/`, isolated from detection rules (`src/server/detection/`), API route handlers (`src/app/api/v1/analyze/*/route.ts`), and React presentation (`src/components/check/VerdictResultCard.tsx`).
