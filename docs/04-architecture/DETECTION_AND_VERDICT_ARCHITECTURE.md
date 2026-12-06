# SAJAG (সজাগ) — Detection & Verdict Architecture

**Date:** 2026-12-06

---

## 1. Verdict Generation Flow

```mermaid
flowchart TD
    S["Signals: Rules + Intel + Optional ML"] --> C1{"Any Verified Phishing or Credential Theft + Impersonation?"}
    C1 -->|Yes| V1["Likely scam"]
    C1 -->|No| C2{"Conflicting Benign + Risky Signals?"}
    C2 -->|Yes| V2["Suspicious (CONFLICTING_SIGNALS)"]
    C2 -->|No| C3{"Moderate Heuristic / Unverified Suspicious Signal?"}
    C3 -->|Yes| V2B["Suspicious"]
    C3 -->|No| C4{"Sufficient Context & All Checks Healthy?"}
    C4 -->|No| V4["Can't tell (INSUFFICIENT_CONTEXT)"]
    C4 -->|Yes| V3["No red flags found (+ Non-Guarantee Disclaimer)"]
```

## 2. Provenance & Versioning
Every result records `pipeline_version`, `ruleset_version`, `model_version`, `intel_snapshot_id`, and `timestamp` so any historical evaluation or error review is reproducible without storing raw user messages.
