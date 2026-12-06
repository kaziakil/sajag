# 22 — Impact Framework Validation

- **Methodological & Data Validation:** `tests/unit/impact-measurement.test.ts` verifies that `recordPrivacySafeImpactEvent` strips `rawText`/PII, `result_viewed` is separated from explicit `decisionOutcome`, and `northStarRateAmongRespondents` and `cantTellRate` compute exact denominators without inflating passive views.
- **Pending Live Validation:** Phase B human comprehension, baseline survey, and follow-up behavioural validation.
