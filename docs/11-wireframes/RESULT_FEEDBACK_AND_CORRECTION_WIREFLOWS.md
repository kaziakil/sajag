# SAJAG (সজাগ) — Result Feedback & Correction Wireflows (`FDB-001`)

| Field | Value |
| --- | --- |
| **Flow ID** | `FDB-001` |
| **API Dependency** | `POST /api/v1/feedback` (`analysis_id`, `verdict`, `decision_outcome`, `helpful`, `category?`, `note <= 300`) |

---

## 1. Inline Feedback & Correction Flow

```text
STEP 1 (Inline on Verdict Card)
+--------------------------------------------------+
| এই ফলাফল কি আপনাকে সিদ্ধান্ত নিতে সাহায্য করেছে? |
| [হ্যাঁ, সতর্ক হয়েছি] [নিশ্চিত হয়েছি] [ফলাফল ভুল/অস্পষ্ট]|
+--------------------------------------------------+
           | (If "ফলাফল ভুল/অস্পষ্ট" clicked)
           v
STEP 2 (Inline Expansion / Compact Drawer)
+--------------------------------------------------+
| কী সমস্যা মনে হয়েছে?                            |
| ( ) বৈধ মেসেজকে ভুলভাবে ঝুঁকিপূর্ণ বলা হয়েছে     |
| ( ) সন্দেহজনক মেসেজ ধরতে পারেনি                  |
| ( ) ব্যাখ্যা পরিষ্কার ছিল না                      |
| ( ) অন্যান্য                                     |
| ঐচ্ছিক মন্তব্য (সর্বোচ্চ ৩০০ অক্ষর):               |
| [______________________________________________] |
| 🔒 ব্যক্তিগত PIN, OTP বা ফোন নম্বর লিখবেন না।    |
| [বাতিল]                       [মতামত পাঠান]     |
+--------------------------------------------------+
           | (Submit -> 200 OK)
           v
STEP 3: "ধন্যবাদ! আপনার মতামত যাচাইয়ের জন্য সংরক্ষণ করা হয়েছে।"
```

- **Important:** User feedback **never** auto-modifies public threat intelligence; it queues aggregated review signals for moderators.
