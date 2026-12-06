# SAJAG — Verdict & Analysis Results Experience

| Field | Value |
| --- | --- |
| **Document ID** | `UX-08` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |
| **Alignment** | `DEC-017` (4-tier non-numeric verdicts), `DEC-019` (no `"Safe"` verdict) |

---

## 1. The Four Approved Verdicts (Strict Standard)

SAJAG displays **exactly four** possible verdicts. Raw probabilities (e.g., `82%`), confidence sliders, and `"Safe"` labels are strictly prohibited.

| Verdict Key | English Label | Bangla Label | Visual Token / Icon | Core Meaning |
| --- | --- | --- | --- | --- |
| `LIKELY_SCAM` | **Likely scam** | **প্রতারণার উচ্চ ঝুঁকি** | Crimson/Red-700 badge + Shield-Alert icon | Multiple strong fraud indicators or verified threat match observed. |
| `SUSPICIOUS` | **Suspicious** | **সন্দেহজনক** | Amber-700 badge + Triangle-Alert icon | Meaningful warning signs found; caution and independent verification needed. |
| `NO_RED_FLAGS` | **No red flags found** | **কোনো ঝুঁকির চিহ্ন পাওয়া যায়নি** | Slate/Teal-700 neutral badge + Info-Check icon | Automated checks found no known scam markers—**not** a guarantee of safety. |
| `CANT_TELL` | **Can't tell** | **নিশ্চিত হওয়া যায়নি** | Cool-Grey-700 badge + Help-Circle icon | Insufficient context, ambiguous text, or unreachable link to assess reliably. |

---

## 2. Verdict Card Anatomy (Top-to-Bottom Hierarchy)

Every result card follows the exact same predictable structure so users learn it once:

1. **Verdict Header:** High-contrast badge (Colour + Icon + Bangla/English Verdict Label) + 1-sentence plain summary.
2. **Why We Flagged / Assessed This ("কেন এই ফলাফল?"):**
   - 2–4 scannable bullet points written in everyday Bangla/English.
   - Each bullet maps to concrete observed evidence (e.g., *"জরুরি ভয় দেখিয়ে তাৎক্ষণিক পদক্ষেপ নিতে বলা হয়েছে"*, *"অচেনা ব্যক্তিগত নম্বর বা ভুয়া ডোমেইন ব্যবহার করা হয়েছে"*).
   - For `NO_RED_FLAGS`: Explicitly displays the honest limit notice (*"নতুন বা অচেনা প্রতারণা এখানে ধরা নাও পড়তে পারে—তবুও যাচাই ছাড়া টাকা বা কোড দেবেন না।"*).
3. **What To Do Next ("এখন আপনার করণীয়"):**
   - Numbered 1–3 concrete actions tailored to the verdict and detected scam type (e.g., *1. কোনো লিংকে ক্লিক বা উত্তর দেবেন না; 2. নিশ্চিত হতে অফিসিয়াল ১৬২৪৭ নম্বরে কল করুন; 3. ইতিমধ্যে পিন/টাকা দিলে দ্রুত পিন বদলান*)
4. **Secondary Actions Row:**
   - **রিপোর্ট করুন (Report this scam)** (pre-fills anonymised context into `/report`)
   - **পরামর্শ কপি করুন (Copy safety summary)** (copies non-PII summary to share with family on WhatsApp)
   - **আরেকটি চেক করুন (Check another)**
5. **Micro-Feedback Prompt (North-Star Metric):**
   - *"এই ফলাফল কি আপনাকে সিদ্ধান্ত নিতে সাহায্য করেছে?"* (`হ্যাঁ, সতর্ক হয়েছি` / `নিশ্চিত হতে সাহায্য করেছে` / `স্পষ্ট ছিল না`) — optional 1-tap, zero PII.
