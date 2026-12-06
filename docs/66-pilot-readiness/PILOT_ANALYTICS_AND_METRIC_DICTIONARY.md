# Pilot Analytics and Metric Dictionary — SAJAG

## 1. Privacy-Preserving Telemetry (`src/lib/analytics/events.ts`)
Verified implementation: `trackResultEvent()` emits only `result_viewed`, `evidence_expanded`, `feedback_submitted` (`helpful`, `decisionOutcome`), `report_initiated`, and `recheck_initiated`. **Zero raw messages, zero raw URLs, zero OTPs/NIDs, and zero cross-site trackers.**

## 2. Metric Dictionary (Targets Are Proposed Until Pilot Data Exists)
| Metric | Purpose | Formula / Source | Privacy Class | Proposed Target |
| :--- | :--- | :--- | :--- | :--- |
| **North-Star: Informed Decision Rate** | Checks where user changed/confirmed decision | `feedback_submitted` (`decisionOutcome`) / viewed results | Anonymous aggregate | Baseline in Stage B |
| **Analysis Completion Rate** | Reliability of check pipeline | Completed checks / initiated checks | Operational count | `>= 98%` (proposed) |
| **Legitimate MFS False-Positive Rate** | Guardrail against alarm fatigue | Legitimate MFS labeled `likely_scam` / total legit MFS | Aggregate eval | `< 2%` (proposed) |
| **Can't Tell Rate** | Calibration of uncertainty | `cant_tell` verdicts / total checks | Aggregate | `5% – 20%` (proposed) |
| **Privacy / Safety Complaints** | Guardrail on user harm | Privacy/safety tickets / active participants | Support log | `0` critical (proposed) |
