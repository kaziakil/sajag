# SAJAG — UX Analytics & Experience Measurement

| Field | Value |
| --- | --- |
| **Document ID** | `UX-17` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **North-Star Metric** | Checks where user confirms a changed or informed decision via in-app response |

---

## 1. Privacy-First Telemetry Rules

- **Zero PII in Analytics:** Never log submitted message text, raw URLs, IP addresses, or user identifiers in UX event streams.
- **Aggregated & Anonymous Events Only:** Measure funnel health, latency, language preference, and helpfulness votes.

---

## 2. Core UX Metrics & Funnel

| Metric | Definition | Target (MVP Baseline) |
| --- | --- | --- |
| **Check Completion Rate** | `%` of started checks (`focus`/`paste`) that result in a displayed verdict | `≥ 80%` |
| **Time to First Verdict (TTFV)** | Median time from clicking `Check Now` to Verdict Card render | `≤ 2.5s` |
| **North-Star Helpfulness Rate** | `%` of feedback responses answering *"হ্যাঁ, সতর্ক হয়েছি"* or *"নিশ্চিত হতে সাহায্য করেছে"* | `≥ 70%` of respondents |
| **Language Split (`bn` vs `en`)** | Share of sessions using Bangla vs English UI | Track baseline |
| **Error / Timeout Rate** | `%` of checks ending in network/timeout error state | `< 2%` |
| **Report Completion Rate** | `%` of `/report` starts that submit successfully | `≥ 65%` |

---

## 3. Event Taxonomy (Non-PII)

- `check_submitted` (`mode: message | url`, `locale: bn | en`)
- `verdict_rendered` (`verdict_tier`, `latency_bucket`, `locale`)
- `verdict_feedback_submitted` (`response: helped_avoid | helped_confirm | unclear`)
- `action_clicked` (`type: report_prefill | copy_summary | check_another | learn_guide`)
- `report_submitted` (`category`, `channel`, `already_affected: boolean`)
