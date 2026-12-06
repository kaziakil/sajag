# SAJAG — Loading, Empty, Error & Edge State Specification

| Field | Value |
| --- | --- |
| **Document ID** | `UX-15` |
| **Status** | Approved Specification |
| **Work Package** | `ST04-PH01-WP02` (Prompt 18) |

---

## 1. Loading States

- **Fast Response (`< 600ms`):** Immediate skeleton or subtle spinner inside button (`যাচাই হচ্ছে...`) to prevent flicker.
- **Extended Inspection (`600ms – 5s`, e.g., URL redirect check):** Calm progressive steps:
  1. *"বার্তা ও লিংক পরীক্ষা করা হচ্ছে..."*
  2. *"পরিচিত প্রতারণার ধরন মিলিয়ে দেখা হচ্ছে..."*
- **Timeout (`> 10s`):** Abort gracefully, preserve user's pasted text, and offer **আবার চেষ্টা করুন (Retry)** + baseline safety reminder (*"সন্দেহজনক মনে হলে উত্তর না দিয়ে অপেক্ষা করুন"*).

---

## 2. Empty & Initial States

- **Homepage First Visit:** Clean input box with helpful Bangla placeholder example and optional 1-tap sample chips.
- **No Reports / Empty Filter in `/learn` or `/alerts`:** Clear message (*"এই বিভাগে এখনো কোনো গাইড নেই"*) + button to **সব দেখুন (View all)**.

---

## 3. Error & Rate-Limit States

| Condition | User-Friendly Message (`bn` / `en`) | Recovery Action |
| --- | --- | --- |
| **Network Offline** | *"ইন্টারনেট সংযোগ নেই। সংযোগ ঠিক করে আবার চেষ্টা করুন।"* | Retry button; input text preserved. |
| **Input Too Short** | *"সঠিক যাচাইয়ের জন্য পুরো মেসেজ বা লিংকটি দিন।"* | Focuses input field. |
| **Rate Limit (`429`)** | *"অল্প সময়ে অনেকগুলো অনুরোধ পাঠানো হয়েছে। কয়েক সেকেন্ড পর আবার চেষ্টা করুন।"* | Countdown / calm retry without blaming user. |
| **Server Error (`5xx`)** | *"এই মুহূর্তে যাচাই সম্পন্ন করা যায়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।"* | Retry button + baseline caution tip. |
| **Unsupported Media / Image** | *"এই মুহূর্তে শুধু লেখা (টেক্সট) ও লিংক যাচাই করা যায়—স্ক্রিনশট থেকে লেখা কপি করে দিন।"* | Clear instruction (MVP scope boundary). |
