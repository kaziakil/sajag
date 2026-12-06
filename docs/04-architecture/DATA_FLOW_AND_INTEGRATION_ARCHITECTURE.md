# SAJAG (সজাগ) — Data Flow & Administrative Moderation Architecture

**Date:** 2026-12-06

---

## Administrative Moderation Workflow

```mermaid
flowchart LR
    Sub["Consented Report (PII Redacted)"] --> Q["Moderation Queue (user_reported)"]
    Q --> Rev["Moderator Review (MFA + RBAC)"]
    Rev -->|Invalid / Spam| Rej["Rejected (Audit Logged)"]
    Rev -->|>=2 Reliable Signals| Cor["Corroborated"]
    Cor -->|Intel Reviewer Approves| Ver["Verified Indicator (Public/Active)"]
    Ver -->|User/Org Appeal| Dis["Disputed (Immediately Hidden)"]
    Ver -->|>90d Unreviewed| Exp["Expired"]
```

- **Strict Boundary:** Private `scam_reports` and public `threat_indicators` live in separate tables; reporter metadata is never exposed publicly.
