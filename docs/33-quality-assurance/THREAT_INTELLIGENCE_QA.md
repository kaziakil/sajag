# Threat Intelligence & Moderation QA

## 1. Verified Lifecycle & Controls
- `tests/unit/threat-intelligence.test.ts` and `tests/unit/admin-workspace.test.ts` verify:
  - Candidate indicators never auto-publish.
  - Separation of duties blocks self-approval of restricted publication actions.
  - Expired and revoked indicators are excluded from active public matching and public alerts.
  - Internal moderation notes are never exposed on public or user-facing endpoints.
