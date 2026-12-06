# Reporting and Moderation Operations — SAJAG

## 1. Live Moderation Status
- **Live Pilot Reports:** **0 real user reports (Blocked pending Stage B activation)**.
- **Code & Workflow Readiness:** Verified via `tests/unit/reporting.test.ts` and `tests/unit/admin-workspace.test.ts`.

## 2. Operational Safeguards
- Strict lifecycle separation: `user_submitted_report` -> `pending_review` -> `intelligence_candidate` -> `verified_indicator` -> `publication_approved`.
- **Zero Auto-Publication:** Report volume alone never triggers public threat-intelligence listing or public accusation.
- **Inaccurate Indicator Response:** Restrict/revoke indicator (`retracted`), audit affected results, record correction history, add regression test, and review approval flow.
