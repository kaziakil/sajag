# SAJAG (সজাগ) — Public Threat Intelligence Wireframes (`INT-001`, `INT-002`)

| Field | Value |
| --- | --- |
| **Screen IDs** | `INT-001` (`/alerts` Listing), `INT-002` (`/alerts/[id]` Detail) |
| **Scope Status** | **Conditional MVP Phase 3 (`Should Have` — `F-08` / `DEC-021`)**, pending owner & legal publication policy approval |
| **API Dependency** | `GET /api/v1/intelligence?q=...` (returns **only** `verified` indicators) |

---

## 1. Wireframes (`INT-001` & `INT-002`)

```text
INT-001: VERIFIED ALERTS DIRECTORY       INT-002: INDICATOR DETAIL
+------------------------------------+   +------------------------------------+
| যাচাইকৃত প্রতারণার সতর্কতা        |   | ডোমেইন: bkash-bonus-2026[.]xyz    |
| [ℹ শুধুমাত্র মডারেশন-যাচাইকৃত    |   | [Verified Indicator]               |
|    ডোমেইন ও ধরন দেখানো হয়।]       |   | ধরন: MFS Phishing                 |
| [Search domain/keyword...]         |   | সর্বশেষ যাচাই: 2026-12-06          |
| [ধরন ▾] [ইন্ডিকেটর ধরন ▾]         |   |------------------------------------|
|------------------------------------|   | সংক্ষিপ্ত বিবরণ:                   |
| • bkash-bonus-2026[.]xyz           |   | অফিসিয়াল বিকাশ ডোমেইনের নকল করে  |
|   [Verified] • MFS • 2026-12-06    |   | পিন সংগ্রহের চেষ্টা।               |
| • parcel-bd-fee[.]top              |   |------------------------------------|
|   [Verified] • Courier • 2026-12-05|   | [ভুল/আপিলের আবেদন করুন]            |
+------------------------------------+   +------------------------------------+
```

---

## 2. Strict Data-Protection Boundaries

- **Never Displayed:** Reporter identity, private message contents, personal credentials, **unverified accusations**, or **personal phone numbers** (high defamation & *Act No. 63 of 2026* risk).
- **Mandatory Disclaimer:** *"তালিকায় না থাকা মানেই নিরাপদ নয় (Absence ≠ Safe)"*.
- **Dispute / Appeal Action:** Every detail view includes a clear **আপিল / সংশোধন অনুরোধ (`Appeal / Dispute`)** link.
