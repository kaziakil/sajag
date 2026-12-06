# Explanation Generation

## Implementation (`src/server/verdict/explanations.ts`)
`buildVerdictExplanation` generates Bangla-first (`summaryBn`, `mainReasonBn`, `limitationsBn`) and English (`summaryEn`, `mainReasonEn`, `limitationsEn`) explanations grounded in `detection.evidence[0]`, never inventing facts or using "Safe".
