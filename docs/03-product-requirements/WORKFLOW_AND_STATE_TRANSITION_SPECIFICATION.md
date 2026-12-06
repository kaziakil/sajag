# SAJAG (সজাগ) — Workflow & State Transition Specification

**Date:** 2026-12-06

---

## 1. Analysis Lifecycle (`WF-ANL-001`)

```mermaid
stateDiagram-v2
    [*] --> InputValidated: POST /api/v1/analyze/*
    InputValidated --> Preprocessing: Zod + RateLimit OK
    Preprocessing --> AnalysisInProgress: NFC + Redact OTP/PIN
    AnalysisInProgress --> EvidenceAggregation: Rules + Intel (+ ML)
    EvidenceAggregation --> Completed: Verdict in {LikelyScam, Suspicious, NoRedFlags}
    EvidenceAggregation --> Inconclusive: Insufficient/Timeout -> CantTell
    InputValidated --> Failed: 400 / 429
```

## 2. Report & Threat-Indicator Lifecycles (`WF-REP-001`, `WF-INT-001`)

```mermaid
stateDiagram-v2
    [*] --> UserReported: Submit Report (Consent OK)
    UserReported --> UnderReview: Moderator Opens
    UnderReview --> Rejected: Spam / Invalid
    UnderReview --> Corroborated: >=2 Independent Signals
    Corroborated --> Verified: Intel Reviewer Approves + Audit Log
    Verified --> Disputed: Appeal Submitted (Immediately Hidden)
    Verified --> Expired: >90 Days Unreviewed
    Disputed --> Verified: Appeal Rejected + Audit
    Disputed --> Removed: Appeal Upheld + Audit
```

- **Invalid Transitions Blocked:** `user_reported` → `verified` directly without `under_review`/human attribution is forbidden (`BR-REP-001`). Every admin transition records `{actor_id, from_state, to_state, reason, timestamp}`.
