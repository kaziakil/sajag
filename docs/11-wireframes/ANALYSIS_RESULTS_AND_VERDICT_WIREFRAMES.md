# SAJAG (সজাগ) — Analysis Results & Verdict Wireframes (`RES-001`–`RES-004`)

| Field | Value |
| --- | --- |
| **Screen IDs** | `RES-001` (`LIKELY_SCAM`), `RES-002` (`SUSPICIOUS`), `RES-003` (`NO_RED_FLAGS`), `RES-004` (`CANT_TELL`) |
| **API Data Fields** | `verdict`, `summary`, `evidence[]`, `limitations[]`, `recommended_actions[]`, `model_version`, `timestamp` |

---

## 1. Shared Information Hierarchy (Mobile & Desktop)

1. **What is the result?** (Badge + Icon + Bangla/English Verdict + 1-sentence summary)
2. **Why did SAJAG reach it?** (2–4 evidence bullets from `evidence[]`)
3. **What should the user do now?** (Numbered 1–3 steps from `recommended_actions[]`)
4. **What limitations apply?** (`limitations[]` disclaimer — mandatory & prominent on `NO_RED_FLAGS` and `CANT_TELL`)
5. **Secondary Actions & Feedback:** `Report` (`RPT-001`), `Copy summary`, `Check another`, and 3-option feedback (`POST /api/v1/feedback`).

---

## 2. Mobile (`360px`) Wireframes for All Four Verdicts

```text
RES-001: LIKELY SCAM                   RES-002: SUSPICIOUS
+----------------------------------+   +----------------------------------+
| [🛡!] প্রতারণার উচ্চ ঝুঁকি         |   | [⚠] সন্দেহজনক (Suspicious)       |
| (Likely scam)                    |   | এই মেসেজে কিছু সতর্কতামূলক লক্ষণ  |
| এই বার্তায় প্রতারণার স্পষ্ট লক্ষণ।|   | পাওয়া গেছে।                       |
|----------------------------------|   |----------------------------------|
| কেন এই ফলাফল?                    |   | কেন এই ফলাফল?                    |
| • জরুরি ভয় ও পিন চাওয়ার লক্ষণ    |   | • অচেনা সংক্ষিপ্ত লিংক আছে       |
| • ভুয়া ডোমেইন: bkash-bd[.]xyz    |   |   [স্বয়ংক্রিয় লক্ষণ]               |
|   [স্বয়ংক্রিয় লক্ষণ]               |   |----------------------------------|
|----------------------------------|   | এখন করণীয়:                       |
| এখন করণীয়:                       |   | ১. সরাসরি অফিসিয়াল নম্বরে যাচাই  |
| ১. টাকা বা কোড দেবেন না।         |   |    করুন।                          |
| ২. অফিসিয়াল ১৬২৪৭ নম্বরে কল করুন |   | ২. সন্দেহ থাকলে উত্তর দেবেন না।   |
|----------------------------------|   |----------------------------------|
| ℹ সীমাবদ্ধতা: স্বয়ংক্রিয় যাচাই। |   | ℹ সীমাবদ্ধতা: প্রেরকের পরিচয়     |
| [রিপোর্ট] [কপি] [আরেকটি চেক]     |   |   অফলাইনে নিশ্চিত করা যায় না।     |
| [সাহায্য করেছে?] [হ্যাঁ][নিশ্চিত][না]|   | [রিপোর্ট] [কপি] [আরেকটি চেক]     |
+----------------------------------+   +----------------------------------+

RES-003: NO RED FLAGS FOUND            RES-004: CAN'T TELL
+----------------------------------+   +----------------------------------+
| [ℹ] কোনো ঝুঁকির চিহ্ন পাওয়া যায়নি|   | [?] নিশ্চিত হওয়া যায়নি            |
| (No red flags found)             |   | (Can't tell)                     |
|----------------------------------|   |----------------------------------|
| যেসব পরীক্ষা করা হয়েছে:          |   | কেন নিশ্চিত হওয়া যায়নি?          |
| • পরিচিত প্রতারণার ধরন ও ভুয়া    |   | • মেসেজটি খুব সংক্ষিপ্ত বা অস্পষ্ট|
|   ডোমেইন তালিকায় মেলেনি।         |   |----------------------------------|
|----------------------------------|   | সীমাবদ্ধতা ও করণীয়:              |
| ⚠ গুরুত্বপূর্ণ সতর্কতা:           |   | • পুরো মেসেজ পেস্ট করে আবার চেষ্টা|
| কোনো ঝুঁকি না পাওয়া মানে এটি     |   |   করুন।                           |
| শতভাগ নিরাপদ তা নয়। নতুন প্রতারণা|   | • অচেনা কাউকে টাকা বা কোড দেবেন  |
| ধরা নাও পড়তে পারে।               |   |   না।                             |
|----------------------------------|   |----------------------------------|
| [কপি] [আরেকটি চেক]               |   | [আবার চেষ্টা করুন] [রিপোর্ট করুন] |
+----------------------------------+   +----------------------------------+
```

---

## 3. Desktop (`≥ 1024px`) Adaptation

On desktop (`768px` centered column), `Why` (`evidence[]`) and `What to do now` (`recommended_actions[]`) may sit in a **2-column split** inside `VerdictCard` (`55%` left Evidence / `45%` right Action Box) for `RES-001`/`RES-002`, keeping `Limitations` and `Feedback` full-width below.
