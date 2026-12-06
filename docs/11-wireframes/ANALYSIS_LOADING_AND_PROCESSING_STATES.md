# SAJAG (সজাগ) — Analysis Loading & Processing States (`LOAD-001`)

| Field | Value |
| --- | --- |
| **State ID** | `LOAD-001` |
| **Shared By** | `CHK-001` (Message Checker), `CHK-002` (URL Checker) |

---

## 1. Loading State Rules

- **Zero Fake Progress Bars:** Never animate synthetic `0% → 100%` percentages.
- **Honest Stage Copy Only:** Reflect actual synchronous Stage A pipeline operations (`~150–400ms` typical; slower only on cold start or network delay).
- **Accessible Announcements:** Live region (`role="status"`, `aria-live="polite"`) announces start and completion cleanly.

---

## 2. State Wireframes

```text
(A) NORMAL ANALYSIS (< 2s)             (B) SLOW ANALYSIS (> 2s)
+----------------------------------+   +----------------------------------+
| [⏳ যাচাই করা হচ্ছে...          ] |   | [⏳ একটু সময় লাগছে...           ] |
| +------------------------------+ |   | +------------------------------+ |
| | ░░░░░░░░░░░░░░░░░░░░ (Calm   | |   | | বার্তার ধরন ও পরিচিত প্রতারণার |
| | ░░░░░░░░░░░           skeleton)| |   | | তথ্য মিলিয়ে দেখা হচ্ছে...       |
| +------------------------------+ |   | | [বাতিল করুন (Cancel)]          |
+----------------------------------+   +----------------------------------+

(C) TIMEOUT (> 10s)                    (D) SERVICE UNAVAILABLE / 429
+----------------------------------+   +----------------------------------+
| ⚠ যাচাই করতে বেশি সময় লাগছে।    |   | ⚠ এই মুহূর্তে সেবাটি ব্যস্ত আছে। |
| আপনার লেখা নিরাপদ আছে। তাড়াহুড়ো   |   | কিছুক্ষণ পর আবার চেষ্টা করুন।   |
| না করে কিছুক্ষণ পর চেষ্টা করুন।   |   | সতর্কতা: সন্দেহজনক লিংকে ক্লিক বা |
| [আবার চেষ্টা করুন] [বাতিল]       |   | টাকা পাঠানো থেকে বিরত থাকুন।     |
+----------------------------------+   +----------------------------------+
```

---

## 3. Navigation & Cancellation Behaviour

- **Cancel Button (Slow State):** Uses `AbortController` to cancel the in-flight `fetch`, restores the enabled `যাচাই করুন` button, and preserves the user's draft text.
- **Route Leave:** Leaving `/` cleanly aborts pending fetch without throwing console errors or stale toasts.
