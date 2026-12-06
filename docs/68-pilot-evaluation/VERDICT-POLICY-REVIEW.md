# Verdict Policy Review — SAJAG

## 1. Current Policy (`src/server/verdict/policy.ts`, `verdict-engine.test.ts`)
- Enforces the 4 approved verdicts: `likely_scam`, `suspicious`, `no_red_flags`, `cant_tell`.
- Never outputs retired `Safe`/`Review`/`Refer` labels or arbitrary scam percentage scores (`verdict-engine.test.ts` verified).
- Separates `no_red_flags` from `cant_tell` so incomplete/failed analysis or unavailable intelligence does not become a reassuring `"No red flags found"` verdict.

## 2. Proposed Verdict-Policy Change Register
- **Status:** **0 policy changes applied in Sprint 21.**
- **Rationale:** Without real Stage B field evidence, altering verdict thresholds or severity weights risks unvalidated regressions against the `rules-1.0.0` / `fusion-1.0.0` baseline. Any future policy change requires before-and-after comparison and owner approval.
