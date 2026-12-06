# SAJAG (সজাগ) — URL Checker Wireframes & Interactions (`CHK-002`)

| Field | Value |
| --- | --- |
| **Screen ID** | `CHK-002` |
| **Route** | `/?mode=url` |
| **API Dependency** | `POST /api/v1/analyze/url` (`url`: `http`/`https`, max `2048` chars) |

---

## 1. Screen Wireframe (`360px` Mobile & Desktop)

```text
+------------------------------------------+
| [ মেসেজ চেক করুন ]  [● লিংক / URL চেক ] |
|------------------------------------------|
| সন্দেহজনক লিংক (URL) এখানে পেস্ট করুন   |
| +--------------------------------------+ |
| | https://bkash-verify-bd[.]xyz/login  | |
| +--------------------------------------+ |
| [পেস্ট করুন]                   [মুছুন]  |
| ℹ আমরা লিংকটি না খুলেই ডোমেইন ও পরিচিত  |
|   তথ্য যাচাই করি।                        |
| [          লিংক যাচাই করুন             ] |
+------------------------------------------+
```

---

## 2. URL Validation & Safety Matrix

| Input Case | Client/Server Behaviour | User-Facing Feedback |
| --- | --- | --- |
| **Empty URL** | Block submit, focus input | *"যাচাই করার জন্য একটি লিংক পেস্ট করুন।"* |
| **Missing Scheme** (`bkash-gift.xyz`) | Displays non-destructive hint or sends with explicit `https://` normalisation notice *without altering target host/path*. | *"https:// যোগ করে যাচাই করা হচ্ছে"* |
| **Unsupported Scheme** (`javascript:`, `file:`, `ftp:`) | Rejected immediately | *"শুধুমাত্র http বা https ওয়েব লিংক যাচাই করা যায়।"* |
| **Private/Local IP** (`127.0.0.1`, `192.168.1.1`) | Blocked (`SSRF` protection) | *"স্থানীয় বা প্রাইভেট নেটওয়ার্কের ঠিকানা যাচাইযোগ্য নয়।"* |
| **Malformed / > 2,048 chars** | Rejected inline | *"সঠিক ওয়েব লিংক ফরম্যাট দিন (সর্বোচ্চ ২,০৪৮ অক্ষর)।"* |
| **Non-URL Sentence** | Offers 1-tap switch to `CHK-001` preserving text | *"এটি একটি মেসেজ মনে হচ্ছে—মেসেজ হিসেবে চেক করবেন?"* |

---

## 3. Strict Safety Rules

- **Never Auto-Open:** Submitted URLs are **never** opened in an iframe, preview window, or clickable `<a>` tag.
- **Reputation-First MVP:** Shows actual backend stages only (static URL parsing + allowlist/verified-intel lookup). Does **not** claim live headless browser rendering unless external SSRF-isolated inspector is active.
