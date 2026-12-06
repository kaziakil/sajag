# SAJAG (সজাগ) — Conceptual Data Model

**Date:** 2026-12-06

---

## Complete Conceptual Data Model

```mermaid
flowchart TB
    ID["Identity & Access (Admin/Mod RBAC)"] -->|moderates| MOD["Moderation & Audit"]
    ANL["Analysis Metadata (Transient Input)"] -->|emits| EVD["Detection Signals & Explanations"]
    ANL -->|receives| FBK["User Feedback (North-Star)"]
    ANL -->|tagged by| VER["Model & Ruleset Versions"]
    REP["Scam Reports (Redacted, Consent-Gated)"] -->|governed by| CON["Consent & Privacy"]
    MOD -->|reviews| REP
    MOD -->|verifies & publishes| INT["Verified Threat Intelligence"]
    INT -->|feeds| ANL
```

- **Strict Decoupling:** `threat_indicators` (Public when `verified`) holds **zero** foreign-key references to private reporter identities; provenance links only to `intel_sources` and internal `moderation_actions`.
