# Verdict Policy Evaluation

`tests/unit/verdict-engine.test.ts` and `tests/unit/results-experience.test.tsx` verify:
- Only `likely_scam`, `suspicious`, `no_red_flags_found`, and `cant_tell` are emitted (never `Safe`, `Review`, or `Refer`).
- `no_red_flags_found` always includes explicit limitation wording that it is not a safety guarantee.
- Failed, partial-failure, contradictory, or insufficient-context checks route to `cant_tell`.
