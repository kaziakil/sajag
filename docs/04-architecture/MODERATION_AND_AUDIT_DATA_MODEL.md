# SAJAG (সজাগ) — Moderation & Audit Data Model

**Date:** 2026-12-06

---

## Moderation Lifecycle Diagram

```mermaid
stateDiagram-v2
    [*] --> UserReported
    UserReported --> UnderReview: Moderator Triage
    UnderReview --> Rejected: Spam / Insufficient
    UnderReview --> Corroborated: >=2 Independent Signals
    Corroborated --> Verified: Intel Reviewer Approves
    Verified --> Disputed: Appeal Filed (Hidden Immediately)
    Verified --> Expired: Past expires_at
    Disputed --> Verified: Appeal Rejected
    Disputed --> Removed: Appeal Upheld
```

- **Immutable History:** Both `moderation_actions` (state transitions on reports/indicators) and `audit_logs` (auth, RBAC, exports, disputes) are append-only (`INSERT` only; `UPDATE`/`DELETE` blocked at repository layer).
