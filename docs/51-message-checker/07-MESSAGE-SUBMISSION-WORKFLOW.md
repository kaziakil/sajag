# 07 — Message Submission Workflow

**Work Package:** `ST06-PH17-WP01`  
**Endpoint:** `POST /api/v1/analyze/message` -> `orchestrateAnalysis({ inputType: "message", ... })`

1. User enters/pastes text and reviews any `hasLikelySensitiveSecret` warning.
2. Client validates via `messageInputSchema` (empty/invalid input makes zero network requests).
3. `submitMessageCheck()` posts JSON to `/api/v1/analyze/message` with `AbortController` support.
4. Backend applies rate limiting, preprocessing, rule/intel/fusion analysis, and returns the `VerdictAssessment`.
