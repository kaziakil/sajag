# SAJAG (সজাগ) — Threat Intelligence Publication & Anti-Defamation Policy

**Date:** 2026-12-06  
**Status:** Draft Governance Policy (Requires Legal Counsel Review before Public Publication)

---

## 1. Indicator Verification Lifecycle

| State | Meaning | Public Visibility |
| :--- | :--- | :--- |
| `user_reported` | Submitted by a user; unverified | **Never public** |
| `under_review` | Queued for human moderator triage | **Never public** |
| `corroborated` | Supported by ≥ 2 independent reliable signals/sources | Internal / restricted |
| `verified` | Confirmed by human moderator against objective evidence (e.g., active phishing page, official advisory) | Eligible for public/API display (if policy approved) |
| `disputed` | Subject to an active correction/appeal request | **Immediately hidden/flagged** pending review |
| `expired` / `removed` | Aged out (e.g., 90 days without `last_seen`) or removed on appeal | **Not public** |

---

## 2. Anti-Defamation & Wording Rules

1. **Report Count ≠ Proof:** A phone number or domain must **never** be published or labelled `"Likely scam"` solely due to multiple user reports.
2. **Distinguish Technical Risk from Owner Intent:** Describe observed technical/pattern indicators (e.g., *"This URL impersonates an official MFS domain"*), not unverified criminal accusations against named individuals.
3. **Correction & Appeal SLA:** Provide a visible, accessible mechanism to dispute any indicator; unpublish disputed records immediately during investigation and log all actions in an immutable audit trail.
