# SAJAG (সজাগ) — Scam Reporting Wireframes & Flow (`RPT-001`, `RPT-002`)

| Field | Value |
| --- | --- |
| **Screen IDs** | `RPT-001` (`/report`), `RPT-002` (Confirmation) |
| **API Dependency** | `POST /api/v1/reports` (`category`, `content` `10..2000`, `url?`, `consent_moderation: true`, `consent_research`) |

---

## 1. Screen-by-Screen Wireframes (`360px` Mobile)

```text
RPT-001: REPORT FORM                   RPT-002: CONFIRMATION
+----------------------------------+   +----------------------------------+
| প্রতারণার রিপোর্ট করুন            |   | [✓] আপনার রিপোর্ট জমা হয়েছে     |
| আপনার পরিচয় ছাড়াই রিপোর্ট করুন।  |   | রেফারেন্স: rep_01J...            |
|----------------------------------|   |----------------------------------|
| ১. প্রতারণার ধরন *               |   | এরপর কী হবে?                     |
| [বিকাশ/নগদ] [OTP/PIN] [চাকরি]    |   | • আমাদের টিম যাচাই করবে।        |
| [কুরিয়ার] [লটারি] [ভুয়া লিংক]    |   | • স্বয়ংক্রিয়ভাবে তাৎক্ষণিক      |
|----------------------------------|   |   প্রকাশ করা হয় না।              |
| ২. কোথায় পেয়েছেন? *              |   | • রিপোর্ট টাকা ফেরতের নিশ্চয়তা  |
| [SMS] [WhatsApp] [FB] [Call]     |   |   দেয় না।                         |
|----------------------------------|   |----------------------------------|
| ৩. সন্দেহজনক মেসেজ বা লিংক *     |   | (If already_affected was checked)|
| +------------------------------+ |   | ⚠ জরুরি করণীয়:                  |
| | (10..2000 chars, pre-filled  | |   | ১. অফিসিয়াল হেল্পলাইন (১৬২৪৭ /  |
| |  if from Verdict Card)       | |   |    ৯৯৯)-এ কল করুন।               |
| +------------------------------+ |   | ২. পিন পরিবর্তন করুন।            |
| ৪. সন্দেহজনক লিংক (ঐচ্ছিক)       |   |----------------------------------|
| [https://...                   ] |   | [আরেকটি চেক করুন] [গাইড দেখুন]  |
| ৫. আনুমানিক তারিখ (ঐচ্ছিক)      |   +----------------------------------+
| [YYYY-MM-DD]                     |
|----------------------------------|
| [ ] টাকা বা কোড দিয়ে ফেলেছি      |
|----------------------------------|
| [x] যাচাইয়ের জন্য মডারেশনে সম্মত *|
| [ ] গবেষণার জন্য বেনামে ব্যবহারের |
|     সম্মতি (ঐচ্ছিক)              |
| 🔒 নিজের PIN/OTP/NID দেবেন না।   |
| [        রিপোর্ট জমা দিন        ] |
+----------------------------------+
```

---

## 2. Validation, Disclosure & Error Rules

- **Mandatory Moderation Consent:** Submit button remains blocked/validated if `consent_moderation` is unchecked.
- **Required Disclosures:** Explicitly states reports are **not auto-verified**, **not auto-published**, and **do not guarantee financial recovery**.
- **Error / Retry:** On network failure or `429`, preserves all form fields and offers `আবার চেষ্টা করুন`.
