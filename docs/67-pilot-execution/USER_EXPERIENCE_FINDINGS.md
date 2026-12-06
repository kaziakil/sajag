# User Experience Findings — SAJAG

## 1. Live UX Research Status
- **Participant Observations / Interviews:** **0 conducted (Blocked pending Stage B activation & owner consent)**. No participant quotes or usability scores are fabricated.

## 2. North-Star & Post-Check Framework (Implemented in Code)
- **North-Star Metric:** Checks where the user changed or confirmed a decision via explicit in-app response (`feedback_submitted.decisionOutcome` in `src/lib/analytics/events.ts`), distinguishing `changed`, `confirmed`, `no_change`, `unsure`, and `no_response` (never inferring avoided financial loss).
- **Usability Watchlist for Stage B:** Comprehension of `"No red flags found"` vs. guaranteed safety, mobile `360px` readability, and clarity of next-step guidance.
