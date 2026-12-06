# SAJAG (সজাগ) — Data Retention & Deletion Policy

**Date:** 2026-12-06  
*(Proposed operational periods pending Bangladesh legal counsel confirmation under **Personal Data Protection Act, 2026 (Act No. 63 of 2026)** — not presented as statutory minimums.)*

---

## Data Retention & Deletion Lifecycle Diagram

```mermaid
flowchart LR
    Raw["Raw Basic Check Input"] -->|Immediate| Disc["Discarded In-Memory (0s Retention)"]
    Rep["Redacted scam_reports"] -->|Rejected| DelR["Hard Delete (30d)"]
    Rep -->|Consent Withdrawn| DelW["Hard Delete / Anonymise"]
    Ind["threat_indicators"] -->|>90d Unreviewed| Exp["Expired / Archived"]
    Aud["audit_logs & moderation_actions"] -->|Legal / Accountability| Keep["Immutable Retention (Counsel Review)"]
```

| Category | Proposed Retention | Deletion / Anonymisation Mechanism | Legal Review Needed? |
| :--- | :--- | :--- | :---: |
| **Raw Check Input** | **0 seconds** (transient only) | Discarded in-memory; never persisted | Confirm transient exemption |
| **Rejected Reports** | 30 days (spam/audit) → Hard Delete | Scheduled Neon cleanup job | **Yes (`Act No. 63`)** |
| **Unverified Reports** | 90 days → Purge or anonymise | Scheduled cleanup / consent withdrawal | **Yes (`Act No. 63`)** |
| **Analysis Metadata & Feedback** | 12–24 months (no PII) | Aggregate & drop old rows | Recommended |
| **Audit & Moderation Logs** | 2+ years (no raw submission PII) | Immutable; account deletion decouples `actor_id` only if legally required | **Yes (`Act No. 63`)** |
