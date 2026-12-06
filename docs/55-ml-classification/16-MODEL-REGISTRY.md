# 16 — Model Registry

**Work Package:** `ST06-PH21-WP01`  
**Implementation:** [src/server/ml/registry.ts](../../src/server/ml/registry.ts)

Enforces the controlled lifecycle (`Experimental -> Evaluated -> Candidate -> Approved -> Deployed -> Deprecated`). `getActiveProductionModel()` currently returns `null`, and `promoteMlModel()` blocks promoting unapproved models (`Cannot promote unapproved model`, verified in `tests/unit/ml-pipeline.test.ts`).
