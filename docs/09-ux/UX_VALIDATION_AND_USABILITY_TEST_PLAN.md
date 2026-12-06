# SAJAG — UX Validation & Usability Test Plan

| Field | Value |
| --- | --- |
| **Document ID** | `UX-20` |
| **Status** | Planned Validation Protocol (Not Yet Executed) |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |

> [!NOTE]
> No moderated usability sessions have been run yet. This document defines the **planned** validation protocol to execute once interactive MVP prototypes (`SCR-01`, `SCR-02`, `SCR-03`) are built.

---

## 1. Validation Objectives

1. Verify whether first-time Bangladeshi mobile users (`PER-P1`, `PER-P2`, `PER-S1`) understand the 4 verdicts—especially the distinction between `No red flags found` and `"Safe"`.
2. Measure task completion rate and time-to-verdict on `360px` Android devices over throttled 4G/3G.
3. Validate naturalness and comprehension of Bangla copy (`bn` default) and Banglish/mixed-script input handling.
4. Confirm WCAG 2.2 AA compliance via automated (`@axe-core/playwright`) and manual screen-reader/keyboard checks.

---

## 2. Planned Participant Cohort (N = 10–12)

- **4× Mobile-first MFS users (`PER-P1`):** Android users in Dhaka/Gazipur/peri-urban areas, primary Bangla readers.
- **3× Urban bilingual / family gatekeepers (`PER-P2`):** Frequent WhatsApp/SMS checkers.
- **3× Young online shoppers/students (`PER-P3`):** URL/marketplace scam exposure.
- **2× Older / lower-digital-literacy participants (`PER-S1`):** Evaluates font legibility, tap targets, and calm copy.

---

## 3. Core Test Tasks & Success Criteria

| Task | Prompt Scenario | Pass Threshold |
| --- | --- | --- |
| **T1** | Paste a suspicious Banglish MFS SMS and explain what to do next | `≥ 90%` unassisted completion; `< 30s` to verdict |
| **T2** | Check a shortened lookalike URL and identify why it is risky | `≥ 85%` recognise non-official domain |
| **T3** | Interpret a `No red flags found` result | `≥ 80%` correctly state *"It is not 100% guaranteed safe"* |
| **T4** | Submit an anonymous scam report without entering personal PIN/NID | `≥ 85%` completion without confusion |
| **T5** | Switch language (`bn` ↔ `en`) while keeping draft text | `100%` notice and preserve text |
