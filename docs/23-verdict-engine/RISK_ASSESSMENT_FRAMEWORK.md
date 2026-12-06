# Risk Assessment Framework

## Multi-Dimensional Assessment
`classifyVerdict` (`src/server/verdict/policy.ts`) evaluates:
1. Processing completeness (`analysisStatus === "completed"` and `failedRuleIds.length === 0` when no signals triggered).
2. Context sufficiency (`hasSufficientContext`).
3. Contradictory evidence (`detection.contradictions`).
4. Signal `severity` (`informational`–`critical`) and `reliability` (`low`–`high`) kept strictly independent.
5. Input-type-specific rules (`message` vs `url`).

## No Scalar Scam Percentages
SAJAG never computes or displays arbitrary weighted percentages (e.g., "92% scam").
