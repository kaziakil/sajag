# 08 — Explanation Generation

**Work Package:** `ST06-PH23-WP01`  
**Implementation:** [src/server/verdict/explanations.ts](../../src/server/verdict/explanations.ts)

`buildVerdictExplanation()` produces deterministic, evidence-grounded `summaryBn`/`summaryEn`, `mainReasonBn`/`mainReasonEn`, `limitationsBn`/`limitationsEn`, and `recommendedActions` without LLM hallucination or unapproved confidence percentages.
