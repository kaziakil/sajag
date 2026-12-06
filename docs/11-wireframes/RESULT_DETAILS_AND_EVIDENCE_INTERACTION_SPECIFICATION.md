# SAJAG (সজাগ) — Result Details & Evidence Interaction Specification

| Field | Value |
| --- | --- |
| **Document ID** | `WF-07` |
| **Applies To** | `RES-001`–`RES-004` (`VerdictCard` progressive disclosure) |

---

## 1. Progressive Disclosure Structure

- **Always Visible (Default):** Verdict badge, plain-language summary, 2–4 observed evidence bullets, 1–3 numbered actions, and limitations notice.
- **Optional `<details>` Expansion (`কারিগরি বিস্তারিত / Technical Details`):**
  - Normalised / defanged domain (`Geist Mono`)
  - Provenance tag (`rules_v1`, `allowlist`, `verified_intel`)
  - `model_version` & analysis `timestamp`
  - Link to related `/learn/[slug]` awareness guide

---

## 2. Six Evidence States

| State | Visual Tag & Presentation |
| --- | --- |
| **Verified Evidence** | Solid `#0F2942` badge: `যাচাইকৃত থ্রেট ইন্ডিকেটর` (matched against moderator-approved IOC store). |
| **Pattern-Based Warning** | Neutral outline badge: `স্বয়ংক্রিয় বিশ্লেষণের লক্ষণ` (rule/heuristic match; explicitly not claimed as human-verified). |
| **Unverified Report** | Dashed slate badge: `অযাচাইকৃত রিপোর্ট` (never presented as confirmed truth on public results). |
| **Missing Evidence** | Neutral text explaining no known indicators matched (`No red flags found` / `Can't tell`). |
| **Conflicting Evidence** | Explains mixed signals (e.g., legitimate brand name paired with unrecognised shortlink → defaults conservatively to `Suspicious`). |
| **Outdated / Unavailable Intel** | Displays `intel_status: feed_unavailable` notice: *"কিছু বহিরাগত তথ্যসূত্র এই মুহূর্তে পাওয়া যায়নি।"* |
