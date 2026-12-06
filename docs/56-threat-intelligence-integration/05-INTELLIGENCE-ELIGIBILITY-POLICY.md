# 05 — Intelligence Eligibility Policy

**Work Package:** `ST06-PH22-WP01`  
**Implementation:** [src/server/intelligence/lifecycle.ts](../../src/server/intelligence/lifecycle.ts)

`assertIndicatorTransition()` and `isIndicatorActive()` enforce the lifecycle (`Candidate` -> `Under Verification` -> `Verified` -> `Published` / `Expired` / `Revoked` / `Withdrawn`). Candidates (`intel-internal-candidate-901`), expired (`intel-expired-902`), and revoked (`intel-revoked-903`) records are strictly excluded from both public search and active detection (verified in `tests/unit/threat-intelligence.test.ts`).
